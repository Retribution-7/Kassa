import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { LoyaltyCard, Product, TransactionStatus } from "@prisma/client";
import { Decimal } from "@prisma/client/runtime/client";
import { LoyaltyService } from "../loyalty/loyalty.service";
import { UpdateBonusType } from "./../loyalty/schemas/bonus.schema";
import { PrismaService } from "../prisma/prisma.service";
import { ReportQueryDto } from "./schemas/report.schema";
import { TransactionCreateDto } from "./schemas/transaction.schema";

@Injectable()
export class TransactionService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly loyaltyService: LoyaltyService,
  ) {}

  private calculateTotals(
    items: { productId: string; quantity: Decimal }[],
    products: Product[],
  ) {
    let totalAmount = new Decimal(0);
    let totalWeightG = 0;

    const itemsData = items.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      const subtotal = product!.price.mul(item.quantity);
      totalAmount = totalAmount.add(subtotal);
      totalWeightG += product!.weightGrams * Number(item.quantity);

      return {
        productId: product!.id,
        productName: product!.name,
        price: product!.price,
        quantity: item.quantity,
        weightGrams: product!.weightGrams,
        subtotal,
      };
    });
    return { itemsData, totalAmount, totalWeightG };
  }

  private generateReceiptNum(): string {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const random = Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(4, "0");
    return `RCP-${date}-${random}`;
  }

  async create(dto: TransactionCreateDto) {
    const productIds = dto.items.map((item) => item.productId);
    const products = await this.prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    for (const item of dto.items) {
      const product = products.find((p) => p.id === item.productId);
      if (!product)
        throw new NotFoundException(`Товар ${item.productId} не найден`);
      if (!product.inStock)
        throw new BadRequestException(`Товар ${product.name} отсутствует`);
    }

    const { itemsData, totalAmount, totalWeightG } = this.calculateTotals(
      dto.items,
      products,
    );

    let discount = new Decimal(0);
    let card: LoyaltyCard | null = null;
    if (dto.loyaltyCardNumber) {
      card = await this.prisma.loyaltyCard.findFirst({
        where: { cardNumber: dto.loyaltyCardNumber },
      });
      if (card) discount = card.discount;
    }

    const receipt = this.generateReceiptNum();

    const finalAmount = totalAmount
      .mul(new Decimal(100).sub(discount))
      .div(100)
      .sub(dto.bonusSpend);

    if (dto.bonusSpend > 0) {
      if (!card || card.bonusBalance < dto.bonusSpend) {
        throw new BadRequestException("Недостаточно баллов");
      }
    }

    if (finalAmount.lessThan(0))
      throw new BadRequestException("Сумма бонусов превышает сумму покупки");

    return this.prisma.$transaction(async (tx) => {
      if (card) {
        await this.loyaltyService.adjustBonus(
          card.cardNumber,
          { type: UpdateBonusType.WRITEOFF, amount: dto.bonusSpend },
          tx,
        );
      }

      const transaction = await tx.transaction.create({
        data: {
          totalAmount,
          discount,
          finalAmount,
          totalWeightG,
          paymentMethod: dto.paymentMethod,
          receiptNum: receipt,
          status: TransactionStatus.COMPLETED,
          loyaltyCardNumber: dto.loyaltyCardNumber,
          items: { create: itemsData },
        },
        include: { items: true },
      });

      if (card) {
        await this.loyaltyService.adjustBonus(
          card.cardNumber,
          { type: UpdateBonusType.ACCRUAL, amount: Number(finalAmount) / 50 },
          tx,
        );
      }

      const earnedBonuses = card ? Math.floor(Number(finalAmount) / 50) : 0;

      return {
        ...transaction,
        earnedBonuses,
      };
    });
  }

  async getReport(dto: ReportQueryDto) {
    const where = {
      createdAt: { gte: new Date(dto.from), lte: new Date(dto.to) },
      status: TransactionStatus.COMPLETED,
    };

    // Основная сводка
    const result = await this.prisma.transaction.aggregate({
      where,
      _sum: { finalAmount: true, totalWeightG: true },
      _count: true,
    });
    const {
      _sum: { totalWeightG, finalAmount },
      _count: totalTransactions,
    } = result;

    // Топ-5 товаров по количеству проданных
    const topProductsRaw = await this.prisma.transactionItem.groupBy({
      by: ["productId", "productName"],
      where: {
        transaction: where,
      },
      _sum: { quantity: true, subtotal: true },
      _count: true,
      orderBy: { _sum: { quantity: "desc" } },
      take: 5,
    });

    const topProducts = topProductsRaw.map((item) => ({
      productId: item.productId,
      name: item.productName,
      quantitySold: Number(item._sum.quantity),
      revenue: Number(item._sum.subtotal),
    }));

    // Разбивка по способам оплаты
    const paymentMethodsRaw = await this.prisma.transaction.groupBy({
      by: ["paymentMethod"],
      where,
      _count: true,
      _sum: { finalAmount: true },
      orderBy: { _count: { paymentMethod: "desc" } },
    });

    const paymentMethods = paymentMethodsRaw.map((item) => ({
      method: item.paymentMethod,
      count: item._count,
      total: Number(item._sum.finalAmount),
    }));

    // Инциденты за период
    const incidentsCount = await this.prisma.weightIncident.count({
      where: {
        createdAt: { gte: new Date(dto.from), lte: new Date(dto.to) },
      },
    });

    return {
      period: { from: dto.from, to: dto.to },
      summary: {
        totalTransactions,
        totalWeightG: totalWeightG ?? 0,
        finalAmount: finalAmount ?? 0,
        avgCheck:
          totalTransactions > 0
            ? Number(finalAmount ?? 0) / totalTransactions
            : 0,
      },
      topProducts,
      paymentMethods,
      incidents: { total: incidentsCount },
    };
  }

  async getAll() {
    return this.prisma.transaction.findMany();
  }

  async findById(id: string) {
    return this.prisma.transaction.findFirst({ where: { id } });
  }
}

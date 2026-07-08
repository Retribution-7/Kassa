import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { LoyaltyCard, Product } from "@prisma/client";
import { Decimal } from "@prisma/client/runtime/client";
import { TransactionStatus } from "../../prisma/generated/enums";
import { LoyaltyService } from "../loyalty/loyalty.service";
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
      let newBalance = 0;
      if (card) {
        newBalance = card.bonusBalance - dto.bonusSpend;
        await tx.loyaltyCard.update({
          where: { cardNumber: dto.loyaltyCardNumber },
          data: { bonusBalance: newBalance },
        });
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

      let balance = new Decimal(0);
      if (card) {
        balance = new Decimal(card.bonusBalance).add(finalAmount.div(50));
        await tx.loyaltyCard.update({
          where: { cardNumber: dto.loyaltyCardNumber },
          data: { bonusBalance: Number(balance) },
        });
      }

      return transaction;
    });
  }

  async getReport(dto: ReportQueryDto) {
    const result = await this.prisma.transaction.aggregate({
      where: {
        createdAt: { gte: new Date(dto.from), lte: new Date(dto.to) },
        status: TransactionStatus.COMPLETED,
      },
      _sum: { finalAmount: true, totalWeightG: true },
      _count: true,
    });
    const {
      _sum: { totalWeightG, finalAmount },
      _count: totalTransactions,
    } = result;

    return {
      period: { from: dto.from, to: dto.to },
      totalTransactions,
      totalWeightG,
      finalAmount,
    };
  }

  async getAll() {
    return this.prisma.transaction.findMany();
  }

  async findById(id: string) {
    return this.prisma.transaction.findFirst({ where: { id } });
  }
}

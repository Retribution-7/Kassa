import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { LoyaltyLevel, PrismaClient } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { UpdateBonusDto, UpdateBonusType } from "./schemas/bonus.schema";
import { LoyaltyCreateDto } from "./schemas/loyalty.schema";

@Injectable()
export class LoyaltyService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: LoyaltyCreateDto) {
    const existing = await this.prisma.loyaltyCard.findUnique({
      where: { cardNumber: dto.cardNumber },
    });
    if (existing)
      throw new ConflictException("Карта с таким номером существует");

    return this.prisma.loyaltyCard.create({
      data: {
        ...dto,
      },
    });
  }

  async getByCardNumber(cardNumber: string) {
    return this.prisma.loyaltyCard.findFirst({ where: { cardNumber } });
  }

  async findAll() {
    return this.prisma.loyaltyCard.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  async adjustBonus(
    cardNumber: string,
    dto: UpdateBonusDto,
    tx?: Omit<
      PrismaClient,
      "$connect" | "$disconnect" | "$on" | "$use" | "$extends"
    >,
  ) {
    const service = tx ?? this.prisma;
    const card = await service.loyaltyCard.findFirst({
      where: { cardNumber },
    });

    if (!card) throw new NotFoundException("Карта с таким номером не найдена");

    if (dto.type === UpdateBonusType.ACCRUAL) {
      card.bonusBalance += dto.amount;
    } else {
      card.bonusBalance -= dto.amount;
    }

    if (card.bonusBalance < 0)
      throw new BadRequestException("Недостаточно баллов");

    return service.loyaltyCard.update({
      where: { cardNumber },
      data: {
        bonusBalance: card.bonusBalance,
        ...(dto.type === UpdateBonusType.ACCRUAL && {
          totalEarned: { increment: dto.amount },
        }),
      },
    });
  }

  async rercalculateLevel(cardNumber: string) {
    const card = await this.prisma.loyaltyCard.findFirst({
      where: { cardNumber },
    });

    if (!card)
      throw new NotFoundException("Карты с таким номером не существует");

    let newLevel: LoyaltyLevel;
    let newDiscount: number;

    if (card.totalEarned >= 5000) {
      newLevel = "GOLD";
      newDiscount = 5;
    } else if (card.totalEarned >= 2000) {
      newLevel = "SILVER";
      newDiscount = 3;
    } else {
      newLevel = "BASIC";
      newDiscount = 0;
    }

    if (card.level === newLevel) {
      return card;
    }

    return this.prisma.loyaltyCard.update({
      where: { cardNumber },
      data: { level: newLevel, discount: newDiscount },
    });
  }
}

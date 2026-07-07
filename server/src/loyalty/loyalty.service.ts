import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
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

  async adjustBonus(cardNumber: string, dto: UpdateBonusDto) {
    const card = await this.prisma.loyaltyCard.findFirst({
      where: { cardNumber },
    });

    if (!card) throw new NotFoundException("Карта с таким номером не найдена");

    dto.type === UpdateBonusType.ACCRUAL
      ? (card.bonusBalance += dto.amount)
      : (card.bonusBalance -= dto.amount);

    if (card.bonusBalance < 0)
      throw new BadRequestException("Недостаточно баллов");

    return this.prisma.loyaltyCard.update({
      where: { cardNumber },
      data: { bonusBalance: card.bonusBalance },
    });
  }
}

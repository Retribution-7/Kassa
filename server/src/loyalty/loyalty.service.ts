import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { Prisma, PrismaClient } from "@prisma/client";
import { DefaultArgs } from "@prisma/client/runtime/client";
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

  async adjustBonus(
    cardNumber: string,
    dto: UpdateBonusDto,
    tx?: Omit<
      PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>,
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
      data: { bonusBalance: card.bonusBalance },
    });
  }
}

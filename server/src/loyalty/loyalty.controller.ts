import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { LoyaltyService } from "./loyalty.service";
import { UpdateBonusDto } from "./schemas/bonus.schema";
import { LoyaltyCreateDto } from "./schemas/loyalty.schema";

@Controller("loyalty")
export class LoyaltyController {
  constructor(private readonly loyaltyService: LoyaltyService) {}

  @Post(":cardNumber/bonus")
  async adjustBonus(
    @Param("cardNumber") cardNumber: string,
    @Body() dto: UpdateBonusDto,
  ) {
    return this.loyaltyService.adjustBonus(cardNumber, dto);
  }

  @Get(":cardNumber")
  async getByCardNumber(@Param("cardNumber") cardNumber: string) {
    return this.loyaltyService.getByCardNumber(cardNumber);
  }

  @Post()
  async create(@Body() dto: LoyaltyCreateDto) {
    return this.loyaltyService.create(dto);
  }
}

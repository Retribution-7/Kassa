import { Module } from "@nestjs/common";
import { LoyaltyModule } from "../loyalty/loyalty.module";
import { TransactionController } from "./transaction.controller";
import { TransactionService } from "./transaction.service";

@Module({
  imports: [LoyaltyModule],
  controllers: [TransactionController],
  providers: [TransactionService],
})
export class TransactionModule {}

import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { CategoryModule } from "./category/category.module";
import { IncidentModule } from "./incident/incident.module";
import { LoyaltyModule } from "./loyalty/loyalty.module";
import { ProductModule } from "./product/product.module";
import { TransactionModule } from "./transaction/transaction.module";

@Module({
  imports: [
    ProductModule,
    CategoryModule,
    TransactionModule,
    LoyaltyModule,
    IncidentModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

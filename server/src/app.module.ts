import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { APP_GUARD } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { AdminModule } from "./admin/admin.module";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { AuthModule } from "./auth/auth.module";
import { CategoryModule } from "./category/category.module";
import { IncidentModule } from "./incident/incident.module";
import { LoyaltyModule } from "./loyalty/loyalty.module";
import { ProductModule } from "./product/product.module";
import { TransactionModule } from "./transaction/transaction.module";

@Module({
  imports: [
    AuthModule,
    ProductModule,
    CategoryModule,
    TransactionModule,
    LoyaltyModule,
    IncidentModule,
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
    AdminModule,
  ],
  controllers: [AppController],
  providers: [AppService, { provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}

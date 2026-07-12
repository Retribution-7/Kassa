import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import "dotenv/config";

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(private readonly config: ConfigService) {
    const url = config.get<string>("DATABASE_URL");
    const adapter = new PrismaPg({
      connectionString: url,
    });
    super({ adapter });
  }
  async onModuleDestroy() {
    return this.$disconnect();
  }
  async onModuleInit() {
    return this.$connect();
  }
}

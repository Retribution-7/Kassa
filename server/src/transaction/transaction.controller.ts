import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { Roles } from "../auth/decorators/roles.decorator";
import { RolesGuard } from "../auth/guards/roles.guard";
import { ReportQueryDto } from "./schemas/report.schema";
import { TransactionCreateDto } from "./schemas/transaction.schema";
import { TransactionService } from "./transaction.service";

@Controller("transaction")
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @Post()
  async create(@Body() dto: TransactionCreateDto) {
    return this.transactionService.create(dto);
  }

  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("admin", "superadmin")
  @Get()
  async getAll() {
    return this.transactionService.getAll();
  }

  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("admin", "superadmin")
  @Get("report")
  async getReport(@Query() dto: ReportQueryDto) {
    return this.transactionService.getReport(dto);
  }

  // Публичный endpoint для n8n (без авторизации)
  @Get("report/daily")
  async getDailyReport(@Query() dto: ReportQueryDto) {
    return this.transactionService.getReport(dto);
  }

  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("admin", "superadmin")
  @Get(":id")
  async findById(@Param("id") id: string) {
    return this.transactionService.findById(id);
  }
}

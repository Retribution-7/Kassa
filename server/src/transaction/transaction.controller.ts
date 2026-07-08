import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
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

  @Get()
  async getAll() {
    return this.transactionService.getAll();
  }

  @Get("report")
  async getReport(@Query() dto: ReportQueryDto) {
    return this.transactionService.getReport(dto);
  }

  @Get(":id")
  async findById(@Param("id") id: string) {
    return this.transactionService.findById(id);
  }
}

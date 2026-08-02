import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { Roles } from "../auth/decorators/roles.decorator";
import { RolesGuard } from "../auth/guards/roles.guard";
import { ProductService } from "./product.service";
import { CreateProductDto, UpdateProductDto } from "./schemas/product.schema";
import { ListProductsQueryDto } from "./schemas/product-pagination.schema";

@Controller("product")
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("admin", "superadmin")
  @Post()
  async create(@Body() dto: CreateProductDto) {
    return this.productService.create(dto);
  }

  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("admin", "superadmin")
  @Put(":id")
  async update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateProductDto,
  ) {
    return this.productService.update(id, dto);
  }

  @Get()
  async findAll(@Query() q: ListProductsQueryDto) {
    return this.productService.findAll(q);
  }

  @Get("search")
  async findByName(@Query("q") query: string) {
    return this.productService.findByName(query);
  }

  @Get("barcode/:code")
  async findByBarcode(@Param("code") code: string) {
    return this.productService.findByBarcode(code);
  }

  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("admin", "superadmin")
  @Delete(":id")
  async delete(@Param("id", ParseUUIDPipe) id: string) {
    return this.productService.deleteById(id);
  }
}

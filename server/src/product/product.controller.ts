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
} from "@nestjs/common";
import { ProductService } from "./product.service";
import { ListProductsQueryDto } from "./schemas/product-pagination.schema";
import { CreateProductDto, UpdateProductDto } from "./schemas/product.schema";

@Controller("product")
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  async create(@Body() dto: CreateProductDto) {
    return this.productService.create(dto);
  }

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

  @Delete(":id")
  async delete(@Param("id", ParseUUIDPipe) id: string) {
    return this.productService.deleteById(id);
  }
}

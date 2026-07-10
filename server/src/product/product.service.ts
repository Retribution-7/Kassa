import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreateProductDto, UpdateProductDto } from "./schemas/product.schema";
import { ListProductsQueryDto } from "./schemas/product-pagination.schema";

@Injectable()
export class ProductService {
  constructor(private readonly prisma: PrismaService) {}
  async create(dto: CreateProductDto) {
    const product = await this.prisma.product.findFirst({
      where: { barcode: dto.barcode },
    });
    if (!product)
      throw new BadRequestException(
        "Продукт с таким штрих-кодом уже существует",
      );
    return this.prisma.product.create({
      data: {
        barcode: dto.barcode,
        name: dto.name,
        price: dto.price,
        unit: dto.unit,
        weightGrams: dto.weightGrams,
        categoryId: dto.categoryId,
        imageUrl: dto.imageUrl,
        inStock: dto.inStock,
        ageRestrict: dto.ageRestrict,
        vatRate: dto.vatRate,
      },
    });
  }

  async findAll(dto: ListProductsQueryDto) {
    const where: Prisma.ProductWhereInput = {};
    if (dto.search) where.name = { contains: dto.search, mode: "insensitive" };
    if (dto.categoryId) where.categoryId = dto.categoryId;
    if (dto.inStock !== undefined) where.inStock = dto.inStock;

    const [data, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        skip: (dto.page - 1) * dto.limit,
        take: dto.limit,
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page: dto.page,
        limit: dto.limit,
        totalPages: Math.ceil(total / dto.limit),
      },
    };
  }

  async findById(id: string) {
    const product = await this.prisma.product.findFirst({ where: { id } });
    if (!product) throw new NotFoundException("Продукт с таким id не найден");
    return product;
  }

  async findByBarcode(barcode: string) {
    const product = await this.prisma.product.findFirst({ where: { barcode } });
    if (!product)
      throw new NotFoundException("Продукт с таким штрих-кодом не найден");
    return product;
  }

  async findByName(q: string) {
    return this.prisma.product.findMany({
      where: {
        name: {
          contains: q,
          mode: "insensitive",
        },
        inStock: true,
      },
    });
  }

  async update(id: string, dto: UpdateProductDto) {
    const product = await this.prisma.product.findFirst({ where: { id } });
    if (!product) throw new NotFoundException("Продукт с таким id не найден");
    return this.prisma.product.update({
      data: {
        barcode: dto.barcode,
        name: dto.name,
        price: dto.price,
        unit: dto.unit,
        weightGrams: dto.weightGrams,
        categoryId: dto.categoryId,
        imageUrl: dto.imageUrl,
        inStock: dto.inStock,
        ageRestrict: dto.ageRestrict,
        vatRate: dto.vatRate,
      },
      where: { id },
    });
  }

  async deleteById(id: string) {
    const product = await this.prisma.product.findFirst({ where: { id } });
    if (!product) throw new NotFoundException("Продукт с таким id не найден");
    return this.prisma.product.delete({ where: { id } });
  }
}

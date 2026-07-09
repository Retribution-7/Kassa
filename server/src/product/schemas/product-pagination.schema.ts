import { createZodDto } from "nestjs-zod";
import { z } from "zod";
import { ProductFilterSchema } from "./product-filter.schema";

export const ProductPaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export class ProductPaginationDto extends createZodDto(
  ProductPaginationSchema,
) {}

export const ListProductsQuerySchema = ProductPaginationSchema.extend(
  ProductFilterSchema.shape,
);

export class ListProductsQueryDto extends createZodDto(
  ListProductsQuerySchema,
) {}

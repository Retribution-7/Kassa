import { createZodDto } from "nestjs-zod";
import { z } from "zod";

export const ProductFilterSchema = z.object({
  search: z.string().optional(),
  inStock: z.coerce.boolean().optional(),
  categoryId: z.uuid().optional(),
});

export class ProductFilterDto extends createZodDto(ProductFilterSchema) {}

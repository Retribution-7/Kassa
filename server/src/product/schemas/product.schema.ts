import { Decimal } from "@prisma/client/runtime/client";
import { createZodDto } from "nestjs-zod";
import { z } from "zod";
import { Unit } from "../../../prisma/generated/enums";

export const UnitEnum = z.enum(Unit);

export const CreateProductSchema = z.object({
  barcode: z.string(),
  name: z.string(),
  price: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/)
    .transform((val) => new Decimal(val)),
  unit: UnitEnum,
  weightGrams: z.number().int(),
  categoryId: z.string(),
  imageUrl: z.string().optional(),
  inStock: z.boolean().default(true),
  ageRestrict: z.number().int().optional(),
  vatRate: z
    .string()
    .regex(/^(?:\d{1,3})(?:\.\d{1,2})?$/)
    .transform((val) => new Decimal(val)),
});

export class CreateProductDto extends createZodDto(CreateProductSchema) {}

export const UpdateProductSchema = CreateProductSchema.partial();

export class UpdateProductDto extends createZodDto(UpdateProductSchema) {}

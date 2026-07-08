import { Decimal } from "@prisma/client/runtime/client";
import { createZodDto } from "nestjs-zod";
import z from "zod";

export const TransactionItemCreateSchema = z.object({
  productId: z.uuid(),
  quantity: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/)
    .transform((val: string) => new Decimal(val)),
});

export const TransactionCreateSchema = z.object({
  paymentMethod: z.string(),
  loyaltyCardNumber: z.string().optional(),
  items: z.array(TransactionItemCreateSchema).min(1),
  bonusSpend: z.int().positive().default(0),
});

export class TransactionCreateDto extends createZodDto(
  TransactionCreateSchema,
) {}

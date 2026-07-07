import { createZodDto } from "nestjs-zod";
import z from "zod";

export const LoyaltyCreateSchema = z.object({
  phone: z.string().optional(),
  name: z.string().optional(),
  cardNumber: z.string().min(1),
});

export class LoyaltyCreateDto extends createZodDto(LoyaltyCreateSchema) {}

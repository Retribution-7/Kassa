import { createZodDto } from "nestjs-zod";
import z from "zod";

export enum UpdateBonusType {
  ACCRUAL = "ACCRUAL",
  WRITEOFF = "WRITEOFF",
}

export const UpdateBonusSchema = z.object({
  type: z.enum(UpdateBonusType),
  amount: z.number().positive(),
});

export class UpdateBonusDto extends createZodDto(UpdateBonusSchema) {}

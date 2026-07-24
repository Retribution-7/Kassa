import { createZodDto } from "nestjs-zod";
import z from "zod";

export const VerifyQrSchema = z.object({
  token: z.string(),
});

export class VerifyQrDto extends createZodDto(VerifyQrSchema) {}

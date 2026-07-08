import { createZodDto } from "nestjs-zod";
import z from "zod";

export const ReportQuerySchema = z.object({
  from: z.iso.datetime(),
  to: z.iso.datetime(),
});

export class ReportQueryDto extends createZodDto(ReportQuerySchema) {}

import { createZodDto } from "nestjs-zod";
import z from "zod";

export const CreateAdminSchema = z.object({
  login: z.string().min(3),
  password: z.string().min(6),
  name: z.string().min(1),
  role: z.enum(["admin", "superadmin"]).default("admin"),
});

export class CreateAdminDto extends createZodDto(CreateAdminSchema) {}

export const UpdateAdminSchema = CreateAdminSchema.partial();

export class UpdateAdminDto extends createZodDto(UpdateAdminSchema) {}

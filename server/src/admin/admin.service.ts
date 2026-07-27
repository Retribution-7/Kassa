import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import QRCode from "qrcode";
import { PrismaService } from "../prisma/prisma.service";
import { CreateAdminDto, UpdateAdminDto } from "./schemas/admin.schema";

@Injectable()
export class AdminService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}
  async create(dto: CreateAdminDto) {
    const existing = await this.prisma.admin.findUnique({
      where: {
        login: dto.login,
      },
    });

    if (existing)
      throw new ConflictException(
        "Администратор с таким логином уже существует",
      );

    const qrSecret = randomUUID();

    const admin = {
      login: dto.login,
      passwordHash: await this.hashPassword(dto.password),
      name: dto.name,
      qrSecret,
      role: dto.role,
    };

    return this.prisma.admin.create({
      data: admin,
      select: {
        id: true,
        login: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });
  }

  findAll() {
    return this.prisma.admin.findMany({
      select: {
        id: true,
        login: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });
  }

  async findOne(id: string) {
    const admin = await this.prisma.admin.findUnique({
      where: { id },
      select: {
        id: true,
        login: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });
    if (!admin) throw new NotFoundException("Администратор не найден");
    return admin;
  }

  async update(id: string, dto: UpdateAdminDto) {
    const admin = await this.prisma.admin.findUnique({ where: { id } });
    if (!admin) throw new NotFoundException("Администратор не найден");

    if (dto.login && dto.login !== admin.login) {
      const existing = await this.prisma.admin.findUnique({
        where: { login: dto.login },
      });
      if (existing) throw new ConflictException("Логин уже занят");
    }

    const data: Record<string, unknown> = { ...dto };
    if (dto.password) {
      data.passwordHash = await this.hashPassword(dto.password);
      delete data.password;
    }
    return this.prisma.admin.update({
      where: { id },
      data,
      select: {
        id: true,
        login: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });
  }

  async remove(id: string) {
    const admin = await this.prisma.admin.findUnique({ where: { id } });
    if (!admin) throw new NotFoundException("Администратор не найден");

    return this.prisma.admin.delete({
      where: { id },
      select: {
        id: true,
        login: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });
  }

  async generateQRImage(id: string) {
    const admin = await this.prisma.admin.findUnique({
      where: { id },
      select: { id: true, qrSecret: true },
    });
    if (!admin) throw new NotFoundException("Администратор не найден");

    const qrImage = await QRCode.toDataURL(admin.qrSecret);
    return { qrImage };
  }

  private async hashPassword(password: string): Promise<string> {
    const saltRounds = Number(this.config.getOrThrow<string>("SALT_ROUNDS"));
    return await bcrypt.hash(password, saltRounds);
  }

  generateQR(adminId: string) {}
}

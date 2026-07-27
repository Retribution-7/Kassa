import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import bcrypt from "bcryptjs";
import { PrismaService } from "../prisma/prisma.service";
import { LoginDto } from "./schemas/auth.schema";
import { VerifyQrDto } from "./schemas/verify-qr.schema";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const admin = await this.prisma.admin.findUnique({
      where: { login: dto.login },
    });

    if (!admin) throw new UnauthorizedException("Неверный логин");

    const isValid = await bcrypt.compare(dto.password, admin.passwordHash);

    if (!isValid) throw new UnauthorizedException("Неверный пароль");
    const access_token = this.jwtService.sign({
      sub: admin.id,
      login: admin.login,
      role: admin.role,
    });
    return {
      access_token,
      admin: {
        id: admin.id,
        role: admin.role,
        name: admin.name,
        login: admin.login,
      },
    };
  }

  async verifyQR(dto: VerifyQrDto) {
    const admin = await this.prisma.admin.findFirst({
      where: { qrSecret: dto.token },
    });

    if (!admin) {
      throw new UnauthorizedException("Неизвестный QR-код");
    }

    const access_token = this.jwtService.sign(
      { sub: admin.id, login: admin.login, role: admin.role },
      { expiresIn: "5m" },
    );

    return {
      access_token,
      admin: { id: admin.id, name: admin.name, role: admin.role },
    };
  }
}

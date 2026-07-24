import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto } from "./schemas/auth.schema";
import { VerifyQrDto } from "./schemas/verify-qr.schema";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post("verify-qr")
  verifyQR(@Body() dto: VerifyQrDto) {
    return this.authService.verifyQR(dto);
  }
}

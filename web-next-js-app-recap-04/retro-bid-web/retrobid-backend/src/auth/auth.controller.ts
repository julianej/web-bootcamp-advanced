import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import { UserResponseDto } from "../users/dto/user-response.dto.js";
import { AuthService } from "./auth.service.js";
import { LoginDto } from "./dto/login.dto.js";
import { RegisterDto } from "./dto/register.dto.js";
import { TokenResponseDto } from "./dto/token-response.dto.js";
import { Public } from "./public.decorator.js";

@Public()
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  async register(@Body() dto: RegisterDto): Promise<UserResponseDto> {
    const user = await this.authService.register(dto);
    return plainToInstance(UserResponseDto, user, {
      excludeExtraneousValues: true,
    });
  }

@Post("login")
  @HttpCode(HttpStatus.OK)
  async login(@Body() dto: LoginDto): Promise<TokenResponseDto> {
    console.log(dto);
    const accessToken = await this.authService.login(dto);
    return { accessToken };
  }
}

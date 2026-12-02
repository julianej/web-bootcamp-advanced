import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

// openssl rand -base64 32
// sets the JWT_SECRET environment variable in .env file

import { Public } from './auth.public.decorator.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  // Is the route public? Yes
  // Skip authentication
    @Post('register')
     @Public()
        register(@Body() dto: RegisterDto) {
        return this.authService.register(dto);
    }

    @Post('login')
       @Public()
    // HttpCode – sets the HTTP response status.
    // HttpStatus – provides the status constant (HttpStatus.OK = 200).
        @HttpCode(HttpStatus.OK)
        login(@Body() dto: LoginDto) {
        return this.authService.login(dto);
    }

    // NestJS automatically returns HTTP 201 Created 
    // for a POST route unless you override the status code.
}

// curl -X POST http://localhost:3000/auth/login 
//   -H "Content-Type: application/json" \
//   -d '{"username":"pixelpirate","password":"your-password"}'
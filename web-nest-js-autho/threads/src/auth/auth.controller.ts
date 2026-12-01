// AuthService will handle registration and password hashing.
// UsersService will handle user-related database operations.
// User entity will define the database table.



import {
  Body,
  Controller,
  Post,
  Get,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import { plainToInstance } from 'class-transformer';

import { AuthService } from './auth.service.js';
import { RegisterDto } from './register.dto.js';
import { LoginDto } from './auth.login.dto.js';
import { UserResponseDto } from '../users/user-response.dto.js';
import { Public } from './auth.public.decorator.js';

import { CurrentUser } from '../users/user-current.decorator.dto.js';
import type { RequestUser } from '../users/user-request.interface.js';
import type { AuthenticatedRequest } from './auth.types.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  // ------ CURRENT USER ------ //
  @Get('me')
  getMe(@CurrentUser() user: RequestUser) {
    return {
      id: user.id,
      username: user.username,
    };
  }

  // ------ REGISTER ------ //
  @Public()
  @Post('register')
  async register(
    @Body() dto: RegisterDto,
  ): Promise<UserResponseDto> {
    const user = await this.authService.register(dto);

    return plainToInstance(
      UserResponseDto,
      user,
      { excludeExtraneousValues: true },
    );
  }

  // ------ LOGIN ------ //
  @Public()
  @HttpCode(HttpStatus.OK)
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
}



// plainToInstance() is a function from class-transformer.
//  It converts a plain JavaScript object (or entity) into an instance of a specific class.

// In your NestJS authentication project,
//  you use it to convert a database User entity into your UserResponseDto.

// If you return this directly, you risk exposing passwordHash in your API response.

// const user = {
//   id: '123-abc',
//   username: 'ada',
//   passwordHash: '$argon2id$...',
// };

// AuthService will handle registration and password hashing.
// UsersService will handle user-related database operations.
// User entity will define the database table.

import {
  Controller,
  Post,
  Body,
} from '@nestjs/common';

import { plainToInstance } from 'class-transformer';

import { LoginDto } from './auth.login.dto.js';

import { AuthService } from './auth.service.js';
import { RegisterDto } from './register.dto.js';
import { UserResponseDto } from './user-response.dto.js';


@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

// Decorator
// Your controller should map the saved user to UserResponseDto:


// ------ REISTER ----- //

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

// ------ LOGIN ----- //

  @Post('login')
    async login(
    @Body() dto: LoginDto,
        ): Promise<{ accessToken: string }> {
        return this.authService.login(dto);
    }
}
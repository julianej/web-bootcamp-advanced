import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';

import { UsersService } from '../users/user.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.usersService.findByUsername(
      dto.username,
    );

    if (existingUser) {
      throw new ConflictException('Username already exists');
    }

    const passwordHash = await argon2.hash(dto.password, {
      type: argon2.argon2id,
    });

    const user = await this.usersService.create(
      dto.username,
      passwordHash,
    );

    return {
      id: user.id,
      username: user.username,
    };
  }

  async login(dto: LoginDto) {
    // 1. Find user.
    const user = await this.usersService.findByUsername(
      dto.username,
    );

    // 2. Reject unknown usernames.
    if (!user) {
      throw new UnauthorizedException('Invalid username or password');
    }

    // 3. Verify password.
    const passwordMatches = await argon2.verify(
      user.passwordHash,
      dto.password,
    );

    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid username or password');
    }

    // 4. Generate JWT.
    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      username: user.username,
    });

    // 5. Return access token.
    return {
      accessToken,
    };
  }
}
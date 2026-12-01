// AuthService will handle registration and password hashing.
// UsersService will handle user-related database operations.
// User entity will define the database table.


import {
  Injectable,
  UnauthorizedException,
  ConflictException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

// IMPORT ALL *
import * as argon2 from 'argon2';

import { User } from '../users/user.entity.js';
import { RegisterDto } from './register.dto.js';

// JASON WEB TOKEN
// npm install @nestjs/jwt @nestjs/config
import { JwtService } from '@nestjs/jwt';
import type { JwtPayload } from './jwt-payload.type.js';
import { LoginDto } from './auth.login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  

  async register(dto: RegisterDto): Promise<User> {
    const existingUser = await this.usersRepository.findOneBy({
      username: dto.username,
    });

    if (existingUser) {
      throw new ConflictException('Username already exists');
    }

    // In auth.service.ts, hash the password before saving the user:
    // VERIFY in SQL light
    // SELECT username, passwordHash
    // FROM users
    // WHERE username = 'ada';
    const passwordHash = await argon2.hash(dto.password, {
      type: argon2.argon2id,
    });

    const user = this.usersRepository.create({
      username: dto.username,
      passwordHash,
    });

    return this.usersRepository.save(user);
  }


async login(
  dto: LoginDto,
): Promise<{ accessToken: string }> {
  const user = await this.usersRepository.findOneBy({
    username: dto.username,
  });

  if (
    !user ||
    !(await argon2.verify(user.passwordHash, dto.password))
  ) {
    throw new UnauthorizedException(
      'Invalid username or password',
    );
  }

  // JWT payload
  const payload: JwtPayload = {
    sub: user.id,
    username: user.username,
    role: user.role,
  };

  const accessToken = await this.jwtService.signAsync(payload);

  return { accessToken };
}};
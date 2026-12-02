// AuthService will handle registration and password hashing.
// UsersService will handle user-related database operations.
// User entity will define the database table.
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
// IMPORT ALL *
import * as argon2 from 'argon2';
import { User } from './user.entity.js';
// JASON WEB TOKEN
// npm install @nestjs/jwt @nestjs/config
import { JwtService } from '@nestjs/jwt';
let AuthService = class AuthService {
    usersRepository;
    jwtService;
    constructor(usersRepository, jwtService) {
        this.usersRepository = usersRepository;
        this.jwtService = jwtService;
    }
    async register(dto) {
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
    async login(dto) {
        // Find user by username
        const user = await this.usersRepository.findOneBy({
            username: dto.username,
        });
        // Verify user and password
        if (!user ||
            !(await argon2.verify(user.passwordHash, dto.password))) {
            throw new UnauthorizedException('Invalid username or password');
        }
        // Generate JWT
        const accessToken = await this.jwtService.signAsync({
            username: user.username,
        }, {
            subject: user.id,
        });
        return { accessToken };
    }
};
AuthService = __decorate([
    Injectable(),
    __param(0, InjectRepository(User)),
    __metadata("design:paramtypes", [Repository,
        JwtService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map
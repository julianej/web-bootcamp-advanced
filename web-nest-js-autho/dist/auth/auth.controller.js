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
import { Body, Controller, Post, Get, } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './register.dto.js';
import { LoginDto } from './auth.login.dto.js';
import { UserResponseDto } from './user-response.dto.js';
import { Public } from './auth.public.decorator.js';
import { CurrentUser } from './user-current.decorator.dto.js';
let AuthController = class AuthController {
    authService;
    constructor(authService) {
        this.authService = authService;
    }
    // ------ CURRENT USER ------ //
    getMe(user) {
        return {
            id: user.id,
            username: user.username,
        };
    }
    // ------ REGISTER ------ //
    async register(dto) {
        const user = await this.authService.register(dto);
        return plainToInstance(UserResponseDto, user, { excludeExtraneousValues: true });
    }
    // ------ LOGIN ------ //
    login(dto) {
        return this.authService.login(dto);
    }
};
__decorate([
    Get('me'),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "getMe", null);
__decorate([
    Public(),
    Post('register'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RegisterDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "register", null);
__decorate([
    Public(),
    Post('login'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LoginDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "login", null);
AuthController = __decorate([
    Controller('auth'),
    __metadata("design:paramtypes", [AuthService])
], AuthController);
export { AuthController };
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
//# sourceMappingURL=auth.controller.js.map
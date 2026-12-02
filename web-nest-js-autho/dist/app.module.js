var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThreadsModule } from './threads/thread.module.js';
import { CommentsModule } from './comments/comments.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
// ValidationPipe handles every controller method that takes a DTO-typed parameter. 
// including automated tests of the whole application.
// Reject Invalid Threads and Comments:
import { APP_PIPE } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { UsersModule } from './users/users.module.js';
// Make sure the data directory exists in your project root.
// mkdir -p data
// PREVIOUSLY
// TypeOrmModule.forRoot({
//   type: 'better-sqlite3',
//   database: 'data/cyber-chat.sqlite',
//   synchronize: true,
//   autoLoadEntities: true,
// })
let AppModule = class AppModule {
};
AppModule = __decorate([
    Module({
        imports: [
            // Load environment variables from .env
            ConfigModule.forRoot({
                isGlobal: true,
            }),
            // Configures TypeORM asynchronously
            TypeOrmModule.forRootAsync({
                inject: [ConfigService],
                useFactory: (configService) => ({
                    type: 'better-sqlite3',
                    // Requires DATABASE_PATH
                    database: configService.getOrThrow('DATABASE_PATH'),
                    // synchronize: false,
                    // For your E2E tests, you need schema synchronization enabled.
                    synchronize: true,
                    autoLoadEntities: true,
                }),
            }),
            ThreadsModule,
            CommentsModule,
            UsersModule,
            AuthModule, // <-- ADD THIS
        ],
        providers: [
            {
                provide: APP_PIPE,
                useValue: new ValidationPipe({
                    // Only properties with validation decorators are allowed
                    whitelist: true,
                    // Rejects unknown properties instead of silently removing them
                    forbidNonWhitelisted: true,
                    // Converts incoming JSON into DTO instances
                    // Data Transfer Object
                    transform: true,
                }),
            },
        ],
    })
], AppModule);
export { AppModule };
// Option B — Separate the authors endpoint
// @Module({
//   imports: [],
//   controllers: [ThreadsController, AuthorController],
//   providers: [ThreadsService, AuthorService],
// })
// export class AppModule {}
//# sourceMappingURL=app.module.js.map
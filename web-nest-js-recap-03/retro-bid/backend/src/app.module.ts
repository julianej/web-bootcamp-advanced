import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from './auth/auth.module.js';

import { AuctionsModule } from './auctions/auctions.module.js';
import { BidsService } from './bids/bids.service.js';
import { BidsModule } from './bids/bids.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // TypeOrmModule.forRootAsync() is a NestJS method 
    // that configures your database connection dynamically using dependency injection.

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'better-sqlite3',
        database: configService.getOrThrow<string>('DATABASE_PATH'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),

    AuthModule,
    AuctionsModule,
    BidsModule,
  ],
})
export class AppModule {}
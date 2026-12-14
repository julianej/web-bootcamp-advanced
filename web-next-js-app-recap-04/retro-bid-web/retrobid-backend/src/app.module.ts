import { Module, ValidationPipe } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { APP_PIPE } from "@nestjs/core";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuctionsModule } from "./auctions/auctions.module.js";
import { AuthModule } from "./auth/auth.module.js";
import { BidsModule } from "./bids/bids.module.js";
import { UsersModule } from "./users/users.module.js";

@Module({

  // SET A GLOBAL PREFIX
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: "better-sqlite3",
        database: config.getOrThrow<string>("DATABASE_PATH"),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    UsersModule,
    AuthModule,
    AuctionsModule,
    BidsModule,
  ],
  providers: [
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    },
  ],
})
export class AppModule {}

import { Module, ValidationPipe } from "@nestjs/common";
import { APP_PIPE } from "@nestjs/core";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ProductsModule } from "./products/products.module.js";
import { UsersModule } from "./users/users.module.js";

import { ConfigModule, ConfigService } from "@nestjs/config";

// part 3: A Database of Their Own
// Create test/products.e2e-spec.ts with the setup from AppModule, 
// the helper createUser(), and the test “creates a product and reads it back”. 
// Run npm run test:e2e twice in a row. Predict the result of the second run.

@Module({
   imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

  TypeOrmModule.forRootAsync({
    // the dependency injection
    imports: [ConfigModule],
    inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: "better-sqlite3" as const,
        database: configService.getOrThrow<string>("DATABASE_PATH"),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),

  // imports: [
  //   TypeOrmModule.forRoot({
  //     type: "better-sqlite3",
  //     database: "data/shop.sqlite",
  //     autoLoadEntities: true,
  //     synchronize: true,
  //     logging: false,
  //   }),
    UsersModule,
    ProductsModule,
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

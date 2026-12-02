import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

// One global ValidationPipe checks every request body 
// and rejects fields that no DTO declares

// What these packages do:
// - class-validator: validates DTO properties (@IsString(), @MinLength() etc.).
// - class-transformer: transforms incoming request data into DTO class instances.
// - ValidationPipe: executes the validation automatically for incoming requests.
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
  // Transforms incoming payloads into DTO instances
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}

// void bootstrap();
bootstrap().catch((error) => {
  console.error('Failed to start application:', error);
  process.exit(1);
});

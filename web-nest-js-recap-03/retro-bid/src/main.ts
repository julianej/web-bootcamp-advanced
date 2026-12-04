import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module.js';

async function bootstrap() {

  const app = await NestFactory.create(AppModule);

  // Global API prefix
  app.setGlobalPrefix('api');

// One global ValidationPipe checks every request body 
// and rejects fields that no DTO declares

// What these packages do:
// - ValidationPipe: executes the validation automatically for incoming requests.
// - class-validator: validates DTO properties (@IsString(), @MinLength() etc.).
  
  app.useGlobalPipes(
      new ValidationPipe({
    // - whitelist: removes any properties that are not defined in the DTO.
      whitelist: true,
    // - forbidNonWhitelisted: throws an error if any properties are not defined in the DTO.
      forbidNonWhitelisted: true,
  // Transforms incoming payloads request data objects into DTO instances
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

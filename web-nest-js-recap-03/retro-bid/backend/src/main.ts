
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module.js';

async function bootstrap() {

  const app = await NestFactory.create(AppModule);

  // Global API prefix
  // Separation: Distinguishes backend API routes from frontend pages.
  app.setGlobalPrefix('api');

   // Enable CORS for the Next.js frontend
  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3001',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });

// One global ValidationPipe checks every request body 
// and rejects fields that no DTO declares
// (@IsString(), @MinLength() etc.).
  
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

  // Start NestJS explicitly on port 3000.
  await app.listen(process.env.PORT ?? 3000);
  // Start NestJS on port 3000

  console.log('NestJS running at http://localhost:3000');
  console.log('API: http://localhost:3000/api');
}

// void bootstrap();
  bootstrap().catch((error) => {
    console.error('Failed to start application:', error);
    process.exit(1);
  });


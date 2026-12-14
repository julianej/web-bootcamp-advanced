import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";

async function bootstrap() {
  const databasePath =
  process.env.DATABASE_PATH || 'data/retrobid-fresh.sqlite';

  const app = await NestFactory.create(AppModule);
  await app.listen(databasePath ?? 3000);
}
await bootstrap();

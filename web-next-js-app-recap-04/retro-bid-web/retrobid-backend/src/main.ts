import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";

async function bootstrap() {
  const databasePath = process.env.BACKEND_PORT || 'data/retrobid-fresh.sqlite';

  const app = await NestFactory.create(AppModule);

  // SET PREFIX for API routing (check lib/api.ts)
  // also check @CONTROLLERS 
  app.setGlobalPrefix("api");

  await app.listen(4000);

  console.log(`RetroBid API running at http://localhost:4000`);
  console.log(`Database: ${databasePath}`);  

}
await bootstrap();

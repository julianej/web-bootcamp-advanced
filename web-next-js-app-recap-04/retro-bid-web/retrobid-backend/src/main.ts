
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";

async function bootstrap() {
  const port = process.env.BACKEND_PORT || 4000;

  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
    credentials: true,
  });

  // Global API prefix
  app.setGlobalPrefix("api");

  await app.listen(port);

  console.log(`RetroBid API running at http://localhost:${port}`);
}

await bootstrap();


import type { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { DataSource } from "typeorm";
import type { App } from "supertest/types.js";
import { AppModule } from "../src/app.module.js";

/** A new application with an empty test database. */
export async function createApp(): Promise<INestApplication<App>> {
  const moduleRef = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();

  const app = moduleRef.createNestApplication();

  await app.init();

  // Clear all tables before each E2E test.
  const dataSource = app.get(DataSource);

  const tableNames = dataSource.entityMetadatas.map(
    (entity) => `"${entity.tableName}"`,
  );

  if (tableNames.length > 0) {
    await dataSource.query(
      `TRUNCATE TABLE ${tableNames.join(", ")} RESTART IDENTITY CASCADE`,
    );
  }

  return app;
}

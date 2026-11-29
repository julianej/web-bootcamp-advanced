import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { Test } from "@nestjs/testing";
import { INestApplication } from "@nestjs/common";
import request from "supertest";
import { AppModule } from "../src/app.module.js";

// TEST npm run test:e2e
// verify the isolation setup, check these two files:
// .env should contain DATABASE_PATH=data/shop.sqlite
// vitest.config.e2e.ts should contain DATABASE_PATH: ":memory:" inside test.env for e2e tests.
// than, your test database and development database are isolated.

describe("Products (e2e)", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("creates a product and reads it back", async () => {
    // Create user, create product, read product.
  });
});
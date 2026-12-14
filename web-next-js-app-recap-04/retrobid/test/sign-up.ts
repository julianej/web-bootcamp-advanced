import type { INestApplication } from "@nestjs/common";
import request from "supertest";
import type { App } from "supertest/types.js";

export const password = "correct horse battery staple";

/** Registers a user, logs them in, and returns the access token. */
export async function signUp(
  app: INestApplication<App>,
  username = "ada",
): Promise<string> {
  await request(app.getHttpServer())
    .post("/auth/register")
    .send({ username, password })
    .expect(201);
  const response = await request(app.getHttpServer())
    .post("/auth/login")
    .send({ username, password })
    .expect(200);
  return response.body.accessToken;
}

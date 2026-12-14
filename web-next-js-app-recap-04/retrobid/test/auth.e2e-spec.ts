import type { INestApplication } from "@nestjs/common";
import request from "supertest";
import type { App } from "supertest/types.js";
import { createApp } from "./create-app.js";
import { password, signUp } from "./sign-up.js";

describe("Auth (e2e)", () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    app = await createApp();
  });

  afterEach(async () => {
    await app.close();
  });

  it("registers a user and answers with id and username only", async () => {
    const response = await request(app.getHttpServer())
      .post("/auth/register")
      .send({ username: "ada", password })
      .expect(201);

    expect(response.body).toEqual({ id: expect.any(String), username: "ada" });
  });

  it("rejects a taken username with 409 and a short password with 400", async () => {
    await signUp(app, "ada");

    await request(app.getHttpServer())
      .post("/auth/register")
      .send({ username: "ada", password })
      .expect(409);
    await request(app.getHttpServer())
      .post("/auth/register")
      .send({ username: "bob", password: "too short" })
      .expect(400);
  });

  it("answers a wrong password and an unknown user with the same 401", async () => {
    await signUp(app, "ada");

    const wrongPassword = await request(app.getHttpServer())
      .post("/auth/login")
      .send({ username: "ada", password: "not the right password" })
      .expect(401);
    const unknownUser = await request(app.getHttpServer())
      .post("/auth/login")
      .send({ username: "nobody", password })
      .expect(401);

    expect(wrongPassword.body).toEqual(unknownUser.body);
  });

  it("puts sub, username, and exp into the token", async () => {
    const token = await signUp(app, "ada");

    const [, payload] = token.split(".");
    expect(
      JSON.parse(Buffer.from(payload ?? "", "base64url").toString()),
    ).toMatchObject({
      sub: expect.any(String),
      username: "ada",
      exp: expect.any(Number),
    });
  });

  it("rejects a forged token with 401", async () => {
    const token = await signUp(app, "ada");

    await request(app.getHttpServer())
      .get("/me/bids")
      .set("Authorization", `Bearer ${token}x`)
      .expect(401);
  });
});

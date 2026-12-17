import type { INestApplication } from "@nestjs/common";
import request from "supertest";
import type { App } from "supertest/types.js";
import { bid, endAuction, listItem } from "./auctions.js";
import { createApp } from "./create-app.js";
import { signUp } from "./sign-up.js";

const THREE_DAYS_IN_MS = 3 * 24 * 60 * 60 * 1000;

describe("Auctions (e2e)", () => {
  let app: INestApplication<App>;
  let ada: string;

  beforeEach(async () => {
    app = await createApp();
    ada = await signUp(app, "ada");
  });

  afterEach(async () => {
    await app.close();
  });

  describe("listing an item", () => {
    it("ends three days after it was created and is public to read", async () => {
      const id = await listItem(app, ada);

      const response = await request(app.getHttpServer())
        .get(`/auctions/${id}`)
        .expect(200);

      expect(response.body).toMatchObject({
        seller: "ada",
        currentPriceInCents: 5000,
        bidCount: 0,
        status: "open",
        winner: null,
      });
      const duration =
        Date.parse(response.body.endsAt) - Date.parse(response.body.createdAt);
      // createdAt has whole seconds, endsAt milliseconds
      expect(duration).toBeGreaterThanOrEqual(THREE_DAYS_IN_MS);
      expect(duration).toBeLessThan(THREE_DAYS_IN_MS + 2000);
    });

    it("rejects an end date in the past, a seller in the body, and a missing token", async () => {
      const item = {
        title: "C64",
        description: "Boxed",
        startingPriceInCents: 5000,
      };

      await request(app.getHttpServer())
        .post("/auctions")
        .set("Authorization", `Bearer ${ada}`)
        .send({ ...item, endsAt: new Date(Date.now() - 60_000).toISOString() })
        .expect(400);
      await request(app.getHttpServer())
        .post("/auctions")
        .set("Authorization", `Bearer ${ada}`)
        .send({ ...item, seller: "eve" })
        .expect(400);
      await request(app.getHttpServer())
        .post("/auctions")
        .send(item)
        .expect(401);
    });

    it("answers 404 for an unknown ID and 400 for an ID that is not a UUID", async () => {
      await request(app.getHttpServer())
        .get(`/auctions/${crypto.randomUUID()}`)
        .expect(404);
      await request(app.getHttpServer()).get("/auctions/abc").expect(400);
    });
  });

  describe("browsing", () => {
    it("lists open auctions soonest first and ended auctions latest first", async () => {
      const first = await listItem(app, ada, 1000, "First");
      const second = await listItem(app, ada, 1000, "Second");
      const third = await listItem(app, ada, 1000, "Third");
      await endAuction(app, first);

      const open = await request(app.getHttpServer())
        .get("/auctions")
        .expect(200);
      const closed = await request(app.getHttpServer())
        .get("/auctions?status=closed")
        .expect(200);

      expect(open.body.map((auction: { id: string }) => auction.id)).toEqual([
        second,
        third,
      ]);
      expect(closed.body).toMatchObject([{ id: first, status: "closed" }]);
    });

    it("filters by the current price and rejects an unknown status", async () => {
      const cheap = await listItem(app, ada, 3000, "Game Boy");
      await listItem(app, ada, 8000, "Amiga 500");

      const response = await request(app.getHttpServer())
        .get("/auctions?maxPriceInCents=5000")
        .expect(200);

      expect(response.body).toMatchObject([{ id: cheap, status: "open" }]);
      await request(app.getHttpServer())
        .get("/auctions?status=sold")
        .expect(400);
    });
  });


  it("sets createdAt to the current time", async () => {
    // Arrange: create an auction
    const id = await listItem(app, ada);

    // Act: retrieve the auction
    const response = await request(app.getHttpServer())
      .get(`/auctions/${id}`)
      .expect(200);

    // Assert: createdAt is within 5 seconds of now
    const { createdAt } = response.body;

    expect(
      Math.abs(Date.now() - Date.parse(createdAt)),
    ).toBeLessThan(5000);
  });


  describe("managing a listing", () => {
    it("lets only the seller fix the text, and only until the first bid", async () => {
      const bob = await signUp(app, "bob");
      const id = await listItem(app, ada);

      await request(app.getHttpServer())
        .patch(`/auctions/${id}`)
        .set("Authorization", `Bearer ${bob}`)
        .send({ title: "Mine now" })
        .expect(403);
      await request(app.getHttpServer())
        .patch(`/auctions/${id}`)
        .set("Authorization", `Bearer ${ada}`)
        .send({ title: "Commodore 64C" })
        .expect(200)
        .expect((response) =>
          expect(response.body.title).toBe("Commodore 64C"),
        );

      await bid(app, bob, id, 5000).expect(201);

      await request(app.getHttpServer())
        .patch(`/auctions/${id}`)
        .set("Authorization", `Bearer ${ada}`)
        .send({ title: "Commodore 64, broken" })
        .expect(409);
      await request(app.getHttpServer())
        .delete(`/auctions/${id}`)
        .set("Authorization", `Bearer ${ada}`)
        .expect(409);
    });

    it("rejects a new price in a PATCH", async () => {
      const id = await listItem(app, ada);

      await request(app.getHttpServer())
        .patch(`/auctions/${id}`)
        .set("Authorization", `Bearer ${ada}`)
        .send({ startingPriceInCents: 1 })
        .expect(400);
    });

    it("withdraws an auction without bids", async () => {
      const id = await listItem(app, ada);

      await request(app.getHttpServer())
        .delete(`/auctions/${id}`)
        .set("Authorization", `Bearer ${ada}`)
        .expect(204);
      await request(app.getHttpServer()).get(`/auctions/${id}`).expect(404);
    });
  });
});

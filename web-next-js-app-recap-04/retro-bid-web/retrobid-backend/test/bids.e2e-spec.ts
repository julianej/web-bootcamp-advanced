import type { INestApplication } from "@nestjs/common";
import request from "supertest";
import type { App } from "supertest/types.js";
import { bid, endAuction, listItem } from "./auctions.js";
import { createApp } from "./create-app.js";
import { signUp } from "./sign-up.js";

describe("Bids (e2e)", () => {
  let app: INestApplication<App>;
  let ada: string;
  let bob: string;
  let eve: string;

  beforeEach(async () => {
    app = await createApp();
    ada = await signUp(app, "ada");
    bob = await signUp(app, "bob");
    eve = await signUp(app, "eve");
  });

  afterEach(async () => {
    await app.close();
  });

  it("accepts only bids that beat the current price", async () => {
    const id = await listItem(app, ada, 5000);

    await bid(app, bob, id, 4000).expect(409);
    await bid(app, bob, id, 5000)
      .expect(201)
      .expect((response) =>
        expect(response.body).toMatchObject({
          bidder: "bob",
          amountInCents: 5000,
        }),
      );
    await bid(app, eve, id, 5000).expect(409);
    await bid(app, eve, id, 6000).expect(201);
    await bid(app, ada, id, 7000).expect(403);

    const auction = await request(app.getHttpServer())
      .get(`/auctions/${id}`)
      .expect(200);
    expect(auction.body).toMatchObject({
      currentPriceInCents: 6000,
      bidCount: 2,
    });
  });

  it("rejects bids on ended and unknown auctions", async () => {
    const id = await listItem(app, ada);
    await endAuction(app, id);

    await bid(app, bob, id, 9000).expect(409);
    await bid(app, bob, crypto.randomUUID(), 9000).expect(404);
  });

  it("lists the bids of an auction, the highest first", async () => {
    const id = await listItem(app, ada, 5000);
    await bid(app, bob, id, 5000).expect(201);
    await bid(app, eve, id, 6000).expect(201);

    const response = await request(app.getHttpServer())
      .get(`/auctions/${id}/bids`)
      .expect(200);

    expect(response.body).toMatchObject([
      { bidder: "eve", amountInCents: 6000 },
      { bidder: "bob", amountInCents: 5000 },
    ]);
  });

  it("names the winner once the auction has ended", async () => {
    const withBids = await listItem(app, ada);
    const withoutBids = await listItem(app, ada);
    await bid(app, bob, withBids, 5000).expect(201);
    await endAuction(app, withBids);
    await endAuction(app, withoutBids);

    const ended = await request(app.getHttpServer())
      .get("/auctions?status=closed")
      .expect(200);

    expect(ended.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: withBids, winner: "bob" }),
        expect.objectContaining({ id: withoutBids, winner: null }),
      ]),
    );
  });

  describe("GET /me/bids", () => {
    it("shows one entry per auction with the user's highest bid and status", async () => {
      const c64 = await listItem(app, ada, 5000, "Commodore 64");
      const amiga = await listItem(app, ada, 5000, "Amiga 500");
      await bid(app, bob, c64, 5000).expect(201);
      await bid(app, eve, c64, 6000).expect(201);
      await bid(app, bob, c64, 7000).expect(201);
      await bid(app, eve, amiga, 5000).expect(201);
      await bid(app, bob, amiga, 5500).expect(201);
      await bid(app, eve, amiga, 6000).expect(201);

      const response = await request(app.getHttpServer())
        .get("/me/bids")
        .set("Authorization", `Bearer ${bob}`)
        .expect(200);

      expect(response.body).toHaveLength(2);
      expect(response.body).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            auctionId: c64,
            title: "Commodore 64",
            myHighestBidInCents: 7000,
            status: "leading",
          }),
          expect.objectContaining({
            auctionId: amiga,
            myHighestBidInCents: 5500,
            status: "outbid",
          }),
        ]),
      );
    });

    it("shows won and lost once the auction has ended", async () => {
      const id = await listItem(app, ada);
      await bid(app, bob, id, 5000).expect(201);
      await bid(app, eve, id, 6000).expect(201);
      await endAuction(app, id);

      const ofEve = await request(app.getHttpServer())
        .get("/me/bids")
        .set("Authorization", `Bearer ${eve}`)
        .expect(200);
      const ofBob = await request(app.getHttpServer())
        .get("/me/bids")
        .set("Authorization", `Bearer ${bob}`)
        .expect(200);

      expect(ofEve.body).toMatchObject([{ status: "won" }]);
      expect(ofBob.body).toMatchObject([{ status: "lost" }]);
    });

    it("needs a token", async () => {
      await request(app.getHttpServer()).get("/me/bids").expect(401);
    });
  });
});

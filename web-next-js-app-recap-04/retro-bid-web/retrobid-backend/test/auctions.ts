import type { INestApplication } from "@nestjs/common";
import { getRepositoryToken } from "@nestjs/typeorm";
import request from "supertest";
import type { App } from "supertest/types.js";
import type { Repository } from "typeorm";
import { Auction } from "../src/auctions/auction.entity.js";

/** Lists an item as the owner of the token and returns its ID. */
export async function listItem(
  app: INestApplication<App>,
  token: string,
  startingPriceInCents = 5000,
  title = "Commodore 64",
): Promise<string> {
  const response = await request(app.getHttpServer())
    .post("/auctions")
    .set("Authorization", `Bearer ${token}`)
    .send({ title, description: "Works, with box", startingPriceInCents })
    .expect(201);
  return response.body.id;
}

export function bid(
  app: INestApplication<App>,
  token: string,
  auctionId: string,
  amountInCents: number,
) {
  return request(app.getHttpServer())
    .post(`/auctions/${auctionId}/bids`)
    .set("Authorization", `Bearer ${token}`)
    .send({ amountInCents });
}

/** The API never creates an auction that has ended, so the test moves its end into the past. */
export async function endAuction(
  app: INestApplication<App>,
  auctionId: string,
): Promise<void> {
  await app
    .get<Repository<Auction>>(getRepositoryToken(Auction))
    .update(auctionId, { endsAt: new Date(Date.now() - 1000) });
}

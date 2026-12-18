import { Test, type TestingModule } from "@nestjs/testing";
import { getRepositoryToken, TypeOrmModule } from "@nestjs/typeorm";
import type { Repository } from "typeorm";
import { Bid } from "../bids/bid.entity.js";
import { BidsModule } from "../bids/bids.module.js";
import { BidsService } from "../bids/bids.service.js";
import { Auction } from "./auction.entity.js";
import { AuctionsService } from "./auctions.service.js";

import { DataSource } from "typeorm";

const minutes = (count: number) => new Date(Date.now() + count * 60 * 1000);

describe("AuctionsService with a database", () => {
  let moduleRef: TestingModule;
  let auctionsService: AuctionsService;
  let bidsService: BidsService;
  let auctions: Repository<Auction>;
  let bids: Repository<Bid>;

  async function listItem(title: string, startingPriceInCents: number) {
    const auction = await auctionsService.createAuction("ada", {
      title,
      description: "A retro classic",
      startingPriceInCents,
    });
    return auction.id;
  }

  async function endsIn(id: string, minutesFromNow: number) {
    await auctions.update(id, { endsAt: minutes(minutesFromNow) });
  }

  beforeEach(async () => {
    moduleRef = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: "postgres",
          url: process.env.DATABASE_URL,
          autoLoadEntities: true,
          synchronize: true,
        }),
        BidsModule,
      ],
    }).compile();


    auctionsService = moduleRef.get(AuctionsService);
    bidsService = moduleRef.get(BidsService);

    auctions = moduleRef.get(getRepositoryToken(Auction));
    bids = moduleRef.get(getRepositoryToken(Bid));

    // CLEAR DATA: TRUNCATE TABLE	Leert Tabellen vollständig.
    await moduleRef.get(DataSource).query(`
      TRUNCATE TABLE "bids", "auctions" RESTART IDENTITY CASCADE
    `);
  });

  afterEach(async () => {
    await moduleRef.close();
  });

  // The two auctions end 30 minutes before and after now: a time zone mix-up
  // between JavaScript and SQLite would put one of them on the wrong side.
  it("splits open and closed auctions at the current time", async () => {
    const soon = await listItem("Game Boy", 1000);
    const later = await listItem("Amiga 500", 1000);
    const recent = await listItem("Walkman", 1000);
    const old = await listItem("Polaroid", 1000);
    await endsIn(soon, 30);
    await endsIn(later, 120);
    await endsIn(recent, -30);
    await endsIn(old, -120);

    const open = await auctionsService.findAll({});
    const closed = await auctionsService.findAll({ status: "closed" });

    expect(open.map((auction) => auction.title)).toEqual([
      "Game Boy",
      "Amiga 500",
    ]);
    expect(closed.map((auction) => auction.title)).toEqual([
      "Walkman",
      "Polaroid",
    ]);
  });

  it("filters by the current price, which the bids raise", async () => {
    const gameBoy = await listItem("Game Boy", 3000);
    await listItem("Amiga 500", 8000);
    const walkman = await listItem("Walkman", 4000);
    await bidsService.placeBid(walkman, "bob", 6000);

    const affordable = await auctionsService.findAll({ maxPriceInCents: 5000 });

    expect(affordable.map((auction) => auction.id)).toEqual([gameBoy]);
  });

  it("loads all bids of an auction that a user has bid on", async () => {
    const walkman = await listItem("Walkman", 4000);
    await listItem("Amiga 500", 8000);
    await bidsService.placeBid(walkman, "bob", 4000);
    await bidsService.placeBid(walkman, "eve", 5000);

    const bidOn = await auctionsService.findBidOnBy("bob");

    expect(bidOn).toHaveLength(1);
    expect(bidOn[0]?.bids).toHaveLength(2);
  });

  it("deletes the bids together with their auction", async () => {
    const walkman = await listItem("Walkman", 4000);
    await bidsService.placeBid(walkman, "bob", 4000);

    await auctions.delete(walkman);

    await expect(moduleRef.get(getRepositoryToken(Bid)).count()).resolves.toBe(
      0,
    );
  });
});

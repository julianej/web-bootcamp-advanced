import {
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { getRepositoryToken } from "@nestjs/typeorm";
import type { Repository } from "typeorm";
import { AuctionsService } from "../auctions/auctions.service.js";
import { Bid } from "./bid.entity.js";
import { BidsService } from "./bids.service.js";

const inOneHour = () => new Date(Date.now() + 60 * 60 * 1000);
const anHourAgo = () => new Date(Date.now() - 60 * 60 * 1000);

describe("BidsService", () => {
  const bids = {
    create: vi.fn(),
    save: vi.fn(),
  } satisfies Partial<Repository<Bid>>;
  const auctionsService = {
    findOne: vi.fn(),
  } satisfies Partial<AuctionsService>;
  let service: BidsService;

  function auctionWith(overrides: object = {}) {
    auctionsService.findOne.mockResolvedValue({
      id: "c64",
      seller: "ada",
      startingPriceInCents: 5000,
      endsAt: inOneHour(),
      bids: [],
      ...overrides,
    });
  }

  beforeEach(async () => {
    vi.resetAllMocks();
    bids.create.mockImplementation((bid: object) => bid);
    bids.save.mockImplementation((bid: object) =>
      Promise.resolve({ id: "bid-id", ...bid }),
    );

    const moduleRef = await Test.createTestingModule({
      providers: [
        BidsService,
        { provide: getRepositoryToken(Bid), useValue: bids },
        { provide: AuctionsService, useValue: auctionsService },
      ],
    }).compile();
    service = moduleRef.get(BidsService);
  });

  it("saves a first bid that reaches the starting price", async () => {
    auctionWith();

    await expect(service.placeBid("c64", "bob", 5000)).resolves.toMatchObject({
      auctionId: "c64",
      bidder: "bob",
      amountInCents: 5000,
    });
  });

  it("rejects a first bid below the starting price", async () => {
    auctionWith();

    await expect(service.placeBid("c64", "bob", 4999)).rejects.toThrow(
      ConflictException,
    );
    expect(bids.save).not.toHaveBeenCalled();
  });

  it("rejects a bid that only matches the highest bid", async () => {
    auctionWith({ bids: [{ bidder: "bob", amountInCents: 6000 }] });

    await expect(service.placeBid("c64", "eve", 6000)).rejects.toThrow(
      ConflictException,
    );
    await expect(service.placeBid("c64", "eve", 6001)).resolves.toBeDefined();
  });

  it("rejects a bid on an auction that has ended", async () => {
    auctionWith({ endsAt: anHourAgo() });

    await expect(service.placeBid("c64", "bob", 9000)).rejects.toThrow(
      ConflictException,
    );
    expect(bids.save).not.toHaveBeenCalled();
  });

  it("rejects a bid of the seller with 403, even when the auction has ended", async () => {
    auctionWith({ endsAt: anHourAgo() });

    await expect(service.placeBid("c64", "ada", 9000)).rejects.toThrow(
      ForbiddenException,
    );
  });

  it("passes on the 404 for an unknown auction", async () => {
    auctionsService.findOne.mockRejectedValue(new NotFoundException());

    await expect(service.placeBid("unknown", "bob", 9000)).rejects.toThrow(
      NotFoundException,
    );
    expect(bids.save).not.toHaveBeenCalled();
  });
});

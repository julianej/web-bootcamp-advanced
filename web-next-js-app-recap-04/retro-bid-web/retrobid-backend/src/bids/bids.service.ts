import {
  ConflictException,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { getMinimumBidInCents, getStatus } from "../auctions/auction-state.js";
import { AuctionsService } from "../auctions/auctions.service.js";
import { Bid } from "./bid.entity.js";

@Injectable()
export class BidsService {
  constructor(
    @InjectRepository(Bid) private readonly bids: Repository<Bid>,
    private readonly auctionsService: AuctionsService,
  ) {}

  /**
   * The checks run in this order: unknown auction (404), own auction (403),
   * ended auction (409), too low (409).
   */
  async placeBid(
    auctionId: string,
    bidder: string,
    amountInCents: number,
  ): Promise<Bid> {
    const auction = await this.auctionsService.findOne(auctionId);
    if (auction.seller === bidder) {
      throw new ForbiddenException("You cannot bid on your own auction");
    }
    if (getStatus(auction, new Date()) === "closed") {
      throw new ConflictException("This auction has ended");
    }
    const minimum = getMinimumBidInCents(auction);
    if (amountInCents < minimum) {
      throw new ConflictException(`A bid must be at least ${minimum} cents`);
    }
    return this.bids.save(
      this.bids.create({ auctionId, bidder, amountInCents }),
    );
  }

  /** The bids of an auction, the highest first. */
  async findForAuction(auctionId: string): Promise<Bid[]> {
    const auction = await this.auctionsService.findOne(auctionId);
    return auction.bids.toSorted((a, b) => b.amountInCents - a.amountInCents);
  }
}

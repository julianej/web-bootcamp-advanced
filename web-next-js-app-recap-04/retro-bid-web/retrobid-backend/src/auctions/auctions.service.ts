import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { LessThanOrEqual, MoreThan, Repository } from "typeorm";
import type { AuthUser } from "../auth/auth.types.js";
import { Bid } from "../bids/bid.entity.js";
import { Auction } from "./auction.entity.js";
import { AuctionsQueryDto } from "./dto/auctions-query.dto.js";
import { CreateAuctionDto } from "./dto/create-auction.dto.js";
import { UpdateAuctionDto } from "./dto/update-auction.dto.js";

const DEFAULT_DURATION_IN_MS = 3 * 24 * 60 * 60 * 1000;

@Injectable()
export class AuctionsService {
  constructor(
    @InjectRepository(Auction) private readonly auctions: Repository<Auction>,
  ) {}

  async createAuction(seller: string, dto: CreateAuctionDto): Promise<Auction> {
    const auction = await this.auctions.save(
      this.auctions.create({
        title: dto.title,
        imageUrl: dto.imageUrl,
        description: dto.description,
        startingPriceInCents: dto.startingPriceInCents,
        endsAt: dto.endsAt ?? new Date(Date.now() + DEFAULT_DURATION_IN_MS),
        seller,
      }),
    );
    return this.findOne(auction.id);
  }

  /**
   * Open auctions end soonest first, closed auctions ended latest first.
   * The database filters and sorts. The current price is not stored, so the
   * price filter computes it in a subquery: the highest bid, or the starting price.
   */
  findAll(query: AuctionsQueryDto): Promise<Auction[]> {
    const now = new Date();
    const closed = query.status === "closed";
    const builder = this.auctions
      .createQueryBuilder("auction")
      .leftJoinAndSelect("auction.bids", "bid")
      .where({ endsAt: closed ? LessThanOrEqual(now) : MoreThan(now) })
      .orderBy("auction.endsAt", closed ? "DESC" : "ASC")
      .addOrderBy("auction.id");

    if (query.maxPriceInCents !== undefined) {
      builder.andWhere(
        (qb) => {
          const highestBid = qb
            .subQuery()
            .select("MAX(priced.amountInCents)")
            .from(Bid, "priced")
            .where("priced.auctionId = auction.id")
            .getQuery();
          return `COALESCE(${highestBid}, auction.startingPriceInCents) <= :maxPriceInCents`;
        },
        { maxPriceInCents: query.maxPriceInCents },
      );
    }
    return builder.getMany();
  }

async findOne(id: string): Promise<Auction> {
  const auction = await this.auctions.findOne({
    where: { id },
    relations: {
      // seller: true,  // ❌ seller is not a relation
      bids: true,
    },
  });

  if (!auction) {
    throw new NotFoundException(`Auction ${id} not found`);
  }

  console.log("BACKEND AUCTION:", auction);
console.log("BACKEND BIDS:", auction.bids);
console.log("BACKEND BID COUNT:", auction.bids?.length);

  return auction;
}

  /** Every auction the user has bid on, once each, with all of its bids. */
  findBidOnBy(username: string): Promise<Auction[]> {
    return this.auctions
      .createQueryBuilder("auction")
      .leftJoinAndSelect("auction.bids", "bid")
      .where((qb) => {
        const ownAuctionIds = qb
          .subQuery()
          .select("own.auctionId")
          .from(Bid, "own")
          .where("own.bidder = :username")
          .getQuery();
        return `auction.id IN ${ownAuctionIds}`;
      })
      .setParameter("username", username)
      .orderBy("auction.endsAt", "ASC")
      .addOrderBy("auction.id")
      .getMany();
  }

  async updateAuction(
    id: string,
    user: AuthUser,
    dto: UpdateAuctionDto,
  ): Promise<Auction> {
    const auction = await this.findOne(id);
    this.assertSellerMayChange(auction, user);
    this.auctions.merge(auction, dto);
    return this.auctions.save(auction);
  }

  async deleteAuction(id: string, user: AuthUser): Promise<void> {
    const auction = await this.findOne(id);
    this.assertSellerMayChange(auction, user);
    await this.auctions.remove(auction);
  }

  // Ownership first: a stranger learns nothing about the bids with a 409
  private assertSellerMayChange(auction: Auction, user: AuthUser): void {
    if (auction.seller !== user.username) {
      throw new ForbiddenException("Only the seller may change this auction");
    }
    if (auction.bids.length > 0) {
      throw new ConflictException(
        "This auction has bids and can no longer be changed",
      );
    }
  }
}

import { Expose } from "class-transformer";
import type { AuctionStatus } from "../auction-state.js";

export class AuctionResponseDto {
  @Expose()
  id: string;

  @Expose()
  title: string;

  @Expose()
  imageUrl: string | null;

  @Expose()
  description: string;

  @Expose()
  seller: string;

  @Expose()
  startingPriceInCents: number;

  @Expose()
  currentPriceInCents: number;

  @Expose()
  bidCount: number;

  @Expose()
  status: AuctionStatus;

  @Expose()
  bids: {
    id: string;
    bidder: string;
    amountInCents: number;
    createdAt: Date;
  }[];

  @Expose()
  winner: string | null;

  @Expose()
  endsAt: Date;

  @Expose()
  createdAt: Date;
}

import { Expose } from "class-transformer";

export class BidResponseDto {
  @Expose()
  id: string;

  @Expose()
  auctionId: string;

  @Expose()
  bidder: string;

  @Expose()
  amountInCents: number;

  @Expose()
  createdAt: Date;
}

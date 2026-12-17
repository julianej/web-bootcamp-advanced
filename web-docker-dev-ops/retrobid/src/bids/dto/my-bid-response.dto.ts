import type { MyBidStatus } from "../../auctions/auction-state.js";

/** One entry per auction the user has bid on. */
export class MyBidResponseDto {
  auctionId: string;
  title: string;
  endsAt: Date;
  currentPriceInCents: number;
  myHighestBidInCents: number;
  status: MyBidStatus;
}

import type { MyBidStatus } from "../../auctions/auction-state.js";
import { Expose } from "class-transformer";


// This DTO controls which fields the frontend receives.
/** One entry per auction the user has bid on. */
// export class MyBidResponseDto {
//   auctionId: string;
//   title: string;
//   endsAt: Date;
//   currentPriceInCents: number;
//   myHighestBidInCents: number;
//   status: MyBidStatus;
// }



export class MyBidResponseDto {
  @Expose()
  auctionId: string;

  @Expose()
  title: string;

  @Expose()
  highestBidInCents: number;

  @Expose()
  currentPriceInCents: number;

  @Expose()
  endsAt: Date;

  @Expose()
  status: MyBidStatus;
}

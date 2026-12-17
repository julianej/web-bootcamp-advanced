import { Controller, Get } from "@nestjs/common";
import {
  getCurrentPriceInCents,
  getMyBidStatus,
  getMyHighestBidInCents,
} from "../auctions/auction-state.js";
import { AuctionsService } from "../auctions/auctions.service.js";
import type { AuthUser } from "../auth/auth.types.js";
import { CurrentUser } from "../auth/current-user.decorator.js";
import { MyBidResponseDto } from "./dto/my-bid-response.dto.js";

// The user comes from the token. A username in the path would either repeat it
// or contradict it, so the route is /me/bids.
@Controller("me/bids")
export class MyBidsController {
  constructor(private readonly auctionsService: AuctionsService) {}

  @Get()
  async findAll(@CurrentUser() user: AuthUser): Promise<MyBidResponseDto[]> {
    const auctions = await this.auctionsService.findBidOnBy(user.username);
    const now = new Date();
    return auctions.map((auction) => ({
      auctionId: auction.id,
      title: auction.title,
      endsAt: auction.endsAt,
      currentPriceInCents: getCurrentPriceInCents(auction),
      // Every auction in the list has at least one bid of this user
      myHighestBidInCents: getMyHighestBidInCents(auction, user.username) ?? 0,
      status: getMyBidStatus(auction, user.username, now),
    }));
  }
}

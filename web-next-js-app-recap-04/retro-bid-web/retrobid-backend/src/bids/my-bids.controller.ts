
import { Controller, Get } from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import type { AuthUser } from "../auth/auth.types.js";
import { CurrentUser } from "../auth/current-user.decorator.js";
import { BidsService } from "./bids.service.js";
import { MyBidResponseDto } from "./dto/my-bid-response.dto.js";

// The user comes from the token.
// No username is needed in the URL.
@Controller("me/bids")
export class MyBidsController {
  constructor(private readonly bidsService: BidsService) {}

  @Get()
  async findMyBids(
    @CurrentUser() user: AuthUser,
  ): Promise<MyBidResponseDto[]> {
    const bids = await this.bidsService.findMyBids(user.username);

    return plainToInstance(MyBidResponseDto, bids, {
      excludeExtraneousValues: true,
    });
  }
}

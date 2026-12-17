import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import type { AuthUser } from "../auth/auth.types.js";
import { CurrentUser } from "../auth/current-user.decorator.js";
import { Public } from "../auth/public.decorator.js";
import { BidsService } from "./bids.service.js";
import { BidResponseDto } from "./dto/bid-response.dto.js";
import { CreateBidDto } from "./dto/create-bid.dto.js";

@Controller("auctions/:auctionId/bids")
export class AuctionBidsController {
  constructor(private readonly bidsService: BidsService) {}

  @Post()
  async placeBid(
    @Param("auctionId", ParseUUIDPipe) auctionId: string,
    @CurrentUser() user: AuthUser,
    @Body() dto: CreateBidDto,
  ): Promise<BidResponseDto> {
    const bid = await this.bidsService.placeBid(
      auctionId,
      user.username,
      dto.amountInCents,
    );
    return plainToInstance(BidResponseDto, bid, {
      excludeExtraneousValues: true,
    });
  }

  @Public()
  @Get()
  async findAll(
    @Param("auctionId", ParseUUIDPipe) auctionId: string,
  ): Promise<BidResponseDto[]> {
    const bids = await this.bidsService.findForAuction(auctionId);
    return plainToInstance(BidResponseDto, bids, {
      excludeExtraneousValues: true,
    });
  }
}

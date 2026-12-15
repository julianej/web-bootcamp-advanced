import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import type { AuthUser } from "../auth/auth.types.js";
import { CurrentUser } from "../auth/current-user.decorator.js";
import { Public } from "../auth/public.decorator.js";
import type { Auction } from "./auction.entity.js";
import {
  getCurrentPriceInCents,
  getStatus,
  getWinner,
} from "./auction-state.js";
import { AuctionsService } from "./auctions.service.js";
import { AuctionResponseDto } from "./dto/auction-response.dto.js";
import { AuctionsQueryDto } from "./dto/auctions-query.dto.js";
import { CreateAuctionDto } from "./dto/create-auction.dto.js";
import { UpdateAuctionDto } from "./dto/update-auction.dto.js";

function toResponse(auction: Auction, now: Date): AuctionResponseDto {
  const response = plainToInstance(AuctionResponseDto, auction, {
    excludeExtraneousValues: true,
  });
  response.currentPriceInCents = getCurrentPriceInCents(auction);
  response.bidCount = auction.bids.length;
  response.status = getStatus(auction, now);
  response.winner = getWinner(auction, now);

  response.bids = auction.bids.map((bid) => ({
    id: bid.id,
    bidder: bid.bidder,
    amountInCents: bid.amountInCents,
    createdAt: bid.createdAt,
  }));

  return response;
}

@Controller("auctions")
export class AuctionsController {
  constructor(private readonly auctionsService: AuctionsService) {}

  @Post()
  async create(
    @CurrentUser() user: AuthUser,
    @Body() dto: CreateAuctionDto,
  ): Promise<AuctionResponseDto> {
    const auction = await this.auctionsService.createAuction(
      user.username,
      dto,
    );
    return toResponse(auction, new Date());
  }

  @Public()
  @Get()
  async findAll(
    @Query() query: AuctionsQueryDto,
  ): Promise<AuctionResponseDto[]> {
    const auctions = await this.auctionsService.findAll(query);
    const now = new Date();
    
    return auctions.map((auction) => toResponse(auction, now));
  }

  @Public()
  @Get(":id")
  async findOne(
    @Param("id", ParseUUIDPipe) id: string,
  ): Promise<AuctionResponseDto> {
    const auction = await this.auctionsService.findOne(id);
    return toResponse(
      auction, 
      new Date());
  }

  @Patch(":id")
  async update(
    @Param("id", ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
    @Body() dto: UpdateAuctionDto,
  ): Promise<AuctionResponseDto> {
    const auction = await this.auctionsService.updateAuction(id, user, dto);
    return toResponse(auction, new Date());
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(
    @Param("id", ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ): Promise<void> {
    await this.auctionsService.deleteAuction(id, user);
  }
}

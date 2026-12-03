import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Req,
  UseGuards,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import { AuthGuard } from '@nestjs/passport';

import { BidsService } from './bids.service.js';
import { CreateBidDto } from './dto/create-bid.dto.js';
import { BidResponseDto } from './dto/bid-response.dto.js';

import type { Request } from 'express';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    username: string;
  };
}

@Controller('auctions/:id/bids')
export class BidsController {
  constructor(
    private readonly bidsService: BidsService,
  ) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.CREATED)
  placeBid(
    @Param('id', ParseUUIDPipe) auctionId: string,
    @Body() dto: CreateBidDto,
    @Req() req: AuthenticatedRequest,
  ): Promise<BidResponseDto> {
    return this.bidsService.placeBid(
      auctionId,
      req.user.id,
      dto.amountInCents,
    );
  }

  @Get()
  findAll(
    @Param('id', ParseUUIDPipe) auctionId: string,
  ): Promise<BidResponseDto[]> {
    return this.bidsService.findAll(auctionId);
  }
}
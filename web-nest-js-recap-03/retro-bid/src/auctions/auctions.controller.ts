
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Req,
  ParseUUIDPipe,
  Query,
} from '@nestjs/common';

import { AuthGuard } from '@nestjs/passport';
import type { Request } from 'express';

import { AuctionsService } from './auctions.service.js';
import { CreateAuctionDto } from './dto/create-auction.dto.js';
import { AuctionResponseDto } from './dto/auction-response.dto.js';
import { Public } from '../auth/auth.public.decorator.js';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    username: string;
  };
}

@Controller('auctions')
export class AuctionsController {
  constructor(
    private readonly auctionsService: AuctionsService,
  ) {}

  // POST /auctions — authenticated
  @Post()
  @UseGuards(AuthGuard('jwt'))
  create(
    @Body() dto: CreateAuctionDto,
    @Req() req: AuthenticatedRequest,
  ): Promise<AuctionResponseDto> {
    return this.auctionsService.create(
      dto,
      req.user.id,
    );
  }


// GET /auctions — public, with optional filters
@Get()
@Public()
findAll(
  @Query('status') status?: string,
  // Filetr for auctions with a specific status (e.g., "open", "closed")
  @Query('maxPriceInCents') maxPriceInCents?: string, 
  // Filter for auctions with a maximum price in cents
): Promise<AuctionResponseDto[]> {
  return this.auctionsService.findAll({
    status,
    maxPriceInCents:
      maxPriceInCents !== undefined
        ? Number(maxPriceInCents)
        : undefined,
  });
}

  // GET /auctions/:id — public
  @Get(':id')
  @Public()
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<AuctionResponseDto> {
    return this.auctionsService.findOne(id);
  }
}

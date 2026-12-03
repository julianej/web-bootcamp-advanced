import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Req,
  ParseUUIDPipe,
} from '@nestjs/common';

import { AuthGuard } from '@nestjs/passport';
import type { Request } from 'express';

import { AuctionsService } from './auctions.service.js';
import { CreateAuctionDto } from './dto/create-auction.dto.js';
import { AuctionResponseDto } from './dto/auction-response.dto.js';
import { Public } from '../auth/auth.public.decorator.js';

interface AuthenticatedRequest extends Request {
  user: {
    sub: string;
    username: string;
  };
}


@Controller('auctions')
export class AuctionsController {
  constructor(
    private readonly auctionsService: AuctionsService,
  ) {}

  // POST /auctions
  @Post()
  // @UseGuards(AuthGuard('jwt')) rejects unauthenticated requests.
  @UseGuards(AuthGuard('jwt'))
  create(
    @Body() dto: CreateAuctionDto,
    @Req() req: AuthenticatedRequest,
  ): Promise<AuctionResponseDto> {
    // Your API responses should be built from Response DTOs, 
    // not directly from TypeORM entities.
    return this.auctionsService.create(
      dto,
      req.user.sub,
    );
  }

  

  // GET /auctions
  @Get()
    @Public()
  findAll(): Promise<AuctionResponseDto[]> {
    return this.auctionsService.findAll();
  }

  // GET /auctions/:id
  @Get(':id')
    @Public()
    findOne(
      @Param('id', ParseUUIDPipe) id: string,
    ): Promise<AuctionResponseDto> {
      return this.auctionsService.findOne(id);
    }
}
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Auction } from './auction.entity.js';
import { User } from '../users/user.entity.js';

import { AuctionsController } from './auctions.controller.js';
import { AuctionsService } from './auctions.service.js';
import { Bid } from '../bids/bid.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Auction, User, Bid]),
  ],
  controllers: [AuctionsController],
  providers: [AuctionsService],
})
export class AuctionsModule {}
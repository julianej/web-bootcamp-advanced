import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Bid } from './bid.entity.js';
import { Auction } from '../auctions/auction.entity.js';
import { User } from '../users/user.entity.js';

import { BidsController } from './bids.controller.js';
import { BidsService } from './bids.service.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Bid, Auction, User]),
  ],
  controllers: [BidsController],
  providers: [BidsService],
})
export class BidsModule {}
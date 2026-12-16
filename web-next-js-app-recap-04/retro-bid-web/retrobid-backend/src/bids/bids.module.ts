import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuctionsModule } from "../auctions/auctions.module.js";
import { AuctionBidsController } from "./auction-bids.controller.js";
import { Bid } from "./bid.entity.js";
import { BidsService } from "./bids.service.js";
import { MyBidsController}  from "./my-bids.controller.js";

@Module({
  imports: [TypeOrmModule.forFeature([Bid]), AuctionsModule],
  controllers: [AuctionBidsController, MyBidsController
  ],
  providers: [BidsService],
})
export class BidsModule {}

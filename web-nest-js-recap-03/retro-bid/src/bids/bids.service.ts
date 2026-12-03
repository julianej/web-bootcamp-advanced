import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Bid } from './bid.entity.js';
import { Auction } from '../auctions/auction.entity.js';
import { User } from '../users/user.entity.js';

import { BidResponseDto } from './dto/bid-response.dto.js';

@Injectable()
export class BidsService {
  constructor(
    @InjectRepository(Bid)
    private readonly bidRepository: Repository<Bid>,

    @InjectRepository(Auction)
    private readonly auctionRepository: Repository<Auction>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async placeBid(
    auctionId: string,
    bidderId: string,
    amountInCents: number,
  ): Promise<BidResponseDto> {
    // const auction = await this.auctionRepository.findOneBy({
    //   id: auctionId,
    const auction = await this.auctionRepository.findOne({
      where: { id: auctionId },
        relations: { seller: true },
    });

    if (!auction) {
      throw new NotFoundException('Auction not found');
    }

    if (auction.seller.id === bidderId) {
      throw new ForbiddenException(
        'Cannot bid on your own auction',
      );
    }

    if (new Date(auction.endsAt) <= new Date()) {
      throw new ConflictException('Auction has ended');
    }

    const highestBid = await this.bidRepository.findOne({
      where: { auctionId },
      order: { amountInCents: 'DESC' },
    });

    const minimumBid = highestBid
      ? highestBid.amountInCents + 1
      : auction.startingPriceInCents;

    if (amountInCents < minimumBid) {
      throw new ConflictException('Bid is too low');
    }

    const bidder = await this.userRepository.findOneBy({
      id: bidderId,
    });

    if (!bidder) {
      throw new NotFoundException('Bidder not found');
    }

    const bid = this.bidRepository.create({
      auctionId,
      bidderId,
      amountInCents,
    });

    const savedBid = await this.bidRepository.save(bid);

    const bidCount = await this.bidRepository.count({
        where: { auctionId: auction.id },
        });

    return {
      id: savedBid.id,
      amountInCents: savedBid.amountInCents,
      bidder: {
        id: bidder.id,
        username: bidder.username,
      },
      createdAt: savedBid.createdAt,
    };
  }

  async findAll(
    auctionId: string,
  ): Promise<BidResponseDto[]> {
    const bids = await this.bidRepository.find({
      where: { auctionId },
      relations: { bidder: true },
      order: { amountInCents: 'DESC' },
    });

    return bids.map((bid) => ({
      id: bid.id,
      amountInCents: bid.amountInCents,
      bidder: {
        id: bid.bidder.id,
        username: bid.bidder.username,
      },
      createdAt: bid.createdAt,
    }));
  }
}

import {
  Injectable,
  NotFoundException,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Auction } from './auction.entity.js';
import { User } from '../users/user.entity.js';
import { Bid } from '../bids/bid.entity.js';

import { CreateAuctionDto } from './dto/create-auction.dto.js';
import { AuctionResponseDto } from './dto/auction-response.dto.js';

@Injectable()
export class AuctionsService {
  constructor(
    @InjectRepository(Auction)
    private readonly auctionsRepository: Repository<Auction>,

    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,

    @InjectRepository(Bid)
    private readonly bidRepository: Repository<Bid>,
  ) {}


  // CREATE
  async create(
    dto: CreateAuctionDto,
    userId: string,
  ): Promise<AuctionResponseDto> {

    // 1. Validate user ID.
    if (!userId) {
      throw new UnauthorizedException(
        'Authenticated user ID is missing',
      );
    }

    // 2. Find seller.
    const seller = await this.usersRepository.findOneBy({
      id: userId,
    });

    if (!seller) {
      throw new NotFoundException('Seller not found');
    }

    // 3. Set dates.
    const createdAt = new Date();

    const endsAt = dto.endsAt
      ? new Date(dto.endsAt)
      : new Date(
          createdAt.getTime() + 3 * 24 * 60 * 60 * 1000,
        );

    if (endsAt <= createdAt) {
      throw new BadRequestException(
        'Auction end date must be in the future',
      );
    }


    // 4. Create auction.
    const auction = this.auctionsRepository.create({
      title: dto.title,
      description: dto.description,
      startingPriceInCents: dto.startingPriceInCents,
      createdAt,
      endsAt,
      seller,
    });

    // 5. Save.
    const savedAuction =
      await this.auctionsRepository.save(auction);

    // 6. Return DTO.
    return this.toResponseDto(savedAuction);
  }

// GET findAll

// GET findAll
async findAll(filters: {
  status?: string;
  maxPriceInCents?: number;
}): Promise<AuctionResponseDto[]> {

  const query = this.auctionsRepository
    .createQueryBuilder('auction')
    .leftJoinAndSelect('auction.seller', 'seller');

  // Filter by dynamically calculated status.
  const status = filters.status?.toLowerCase();

  if (status === 'active' || status === 'open') {
    query.andWhere('auction.endsAt > :now', {
      now: new Date(),
    });
  } else if (status === 'closed') {
    query.andWhere('auction.endsAt <= :now', {
      now: new Date(),
    });
  }

  // Filter by dynamically calculated current price.
  if (filters.maxPriceInCents !== undefined) {
    const highestBidSubquery = query
      .subQuery()
      .select('MAX(bid.amountInCents)')
      .from(Bid, 'bid')
      .where('bid.auctionId = auction.id')
      .getQuery();

    query.andWhere(
      `COALESCE(
        (${highestBidSubquery}),
        auction.startingPriceInCents
      ) <= :maxPrice`,
      {
        maxPrice: filters.maxPriceInCents,
      },
    );
  }

  // Execute database query.
  const auctions = await query.getMany();

  // Convert entities into response DTOs.
  return Promise.all(
    auctions.map((auction) =>
      this.toResponseDto(auction),
    ),
  );
}



  // READ ONE
  async findOne(
    id: string,
  ): Promise<AuctionResponseDto> {
    const auction = await this.auctionsRepository.findOne({
      where: { id },
      relations: {
        seller: true,
      },
    });

    if (!auction) {
      throw new NotFoundException('Auction not found');
    }

    return this.toResponseDto(auction);
  }


 // ENTITY -> RESPONSE DTO
private async toResponseDto(
  auction: Auction,
): Promise<AuctionResponseDto> {
  const highestBid = await this.bidRepository.findOne({
    where: { auctionId: auction.id },
    order: {
      amountInCents: 'DESC',
    },
  });

  const bidCount = await this.bidRepository.count({
    where: { auctionId: auction.id },
  });

  // Calculate auction status dynamically.
  const status =
    new Date() < new Date(auction.endsAt)
      ? 'open'
      : 'closed';

  return {
    id: auction.id,
    title: auction.title,
    description: auction.description,
    startingPriceInCents:
      auction.startingPriceInCents,
    currentPriceInCents:
      highestBid?.amountInCents ??
      auction.startingPriceInCents,
    bidCount,
    createdAt: auction.createdAt,
    endsAt: auction.endsAt,
    status,
    seller: auction.seller.username,
  };
}};
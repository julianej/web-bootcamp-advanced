import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Auction } from './auction.entity.js';
import { User } from '../users/user.entity.js';

import { CreateAuctionDto } from './dto/create-auction.dto.js';
import { AuctionResponseDto } from './dto/auction-response.dto.js';

@Injectable()
export class AuctionsService {
  constructor(
    @InjectRepository(Auction)
    private readonly auctionsRepository: Repository<Auction>,

    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  // CREATE
  async create(
    dto: CreateAuctionDto,
    userId: string,
  ): Promise<AuctionResponseDto> {

    const seller = await this.usersRepository.findOneBy({
      id: userId,
    });

    if (!seller) {
      throw new NotFoundException('Seller not found');
    }

    const createdAt = new Date();

    // If endsAt is provided, use it; 
    // otherwise, set it to 3 days from now.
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

    const auction = this.auctionsRepository.create({
      title: dto.title,
      description: dto.description,
      startingPriceInCents: dto.startingPriceInCents,
      createdAt,
      endsAt,
      seller,
    });

    const savedAuction =
      await this.auctionsRepository.save(auction);

    return this.toResponseDto(savedAuction);
  }

// Your TypeORM version expects object-based relations instead of arrays.

//   async findAll(): Promise<AuctionResponseDto[]> {
//     const auctions = await this.auctionsRepository.find({
//       relations: ['seller'],
//       order: {
//         createdAt: 'DESC',
//       },
//     });

//     return auctions.map((auction) =>
//       this.toResponseDto(auction),
//     );
//   }

async findAll(): Promise<AuctionResponseDto[]> {
  const auctions = await this.auctionsRepository.find({
    relations: {seller: true,},
    order: {
      createdAt: 'DESC',
    },
  });

  return auctions.map((auction) =>
    this.toResponseDto(auction),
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
  // Map entity to response DTO 
  private toResponseDto(
    
  // ENTITY: database representation
    auction: Auction,
  ): 
  AuctionResponseDto 
  // // RESPONSE DTO: API representation
{
    return {
      id: auction.id,
      title: auction.title,
      description: auction.description,
      startingPriceInCents: auction.startingPriceInCents,
      createdAt: auction.createdAt,
      endsAt: auction.endsAt,
      seller: auction.seller.username,
    };
  }
}


// Test A — Without token
// curl -i -X POST http://localhost:3000/auctions \
// -H "Content-Type: application/json" \
// -d '{
//   "title": "Vintage Camera",
//   "description": "Classic camera",
//   "startingPriceInCents": 15000
// }'


// Test B — With token and seller field
// curl -i -X POST http://localhost:3000/auctions \
// -H "Content-Type: application/json" \
// -H "Authorization: Bearer $TOKEN" \
// -d '{
//   "title": "Vintage Camera",
//   "description": "Classic camera",
//   "startingPriceInCents": 15000,
//   "seller": "someone-else"
// }'

// Test C — With token and no seller field
// curl -i -X POST http://localhost:3000/auctions \
// -H "Content-Type: application/json" \
// -H "Authorization: Bearer $TOKEN" \
// -d '{
//   "title": "Vintage Camera",
//   "description": "Classic camera",
//   "startingPriceInCents": 15000
// }'
import { Expose } from 'class-transformer';

export class AuctionResponseDto {

  // export class AuctionResponseDto {
  // id: string;
  // title: string;
  // description: string;
  // startingPriceInCents: number;
  // currentPriceInCents: number;
  // bidCount: number;
  // createdAt: Date;
  // endsAt: Date;
  // seller: string;
  // status: 'open' | 'closed';

  // I recommend adding @Expose() to all properties if you're using 
  // plainToInstance() with excludeExtraneousValues: true.
  // The DTO only defines the response structure.

  @Expose()
  id: string;

  @Expose()
  title: string;

  @Expose()
  description: string;

  @Expose()
  startingPriceInCents: number;

  @Expose()
  currentPriceInCents: number;

  @Expose()
  bidCount: number;

  @Expose()
  createdAt: Date;

  @Expose()
  endsAt: Date;

  @Expose()
  seller: string;

  @Expose()
  status: 'open' | 'closed';

  @Expose()
  winner: string | null;
}


// Response DTO
// Maps entity data into public API response
export class AuctionResponseDto {
  id: string;
  title: string;
  description: string;
  startingPriceInCents: number;
  currentPriceInCents: number;
  bidCount: number;
  createdAt: Date;
  endsAt: Date;
  seller: string;
  status: 'open' | 'closed';
}


// Response DTO
// Maps entity data into public API response
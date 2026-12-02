export class AuctionResponseDto {
  id: string;
  title: string;
  description: string;
  startingPriceInCents: number;
  createdAt: Date;
  endsAt: Date;
  seller: string;
}
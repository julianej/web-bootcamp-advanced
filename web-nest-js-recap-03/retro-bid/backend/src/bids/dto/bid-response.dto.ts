export class BidResponseDto {
  id: string;
  amountInCents: number;
  bidder: {
    id: string;
    username: string;
  };
  createdAt: Date;
}
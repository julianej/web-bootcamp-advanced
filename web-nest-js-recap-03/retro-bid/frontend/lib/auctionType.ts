export interface Auction {
  id: string;
  title: string;
  description: string;
  startingPriceInCents: number;
  currentPriceInCents: number;
  bidCount: number;
  createdAt: string;
  endsAt: string;
  seller: {
    id: string;
    username: string;
  };
}
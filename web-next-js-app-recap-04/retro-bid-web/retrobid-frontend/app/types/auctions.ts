// AUCTION TYPE
export type Auction = {
  id: string;
  title: string;
  description: string;
  startingPriceInCents: number;
  currentPriceInCents: number;
  bidCount: number;
  status: string;
  endsAt: string;
  imageUrl?: string | null;
};
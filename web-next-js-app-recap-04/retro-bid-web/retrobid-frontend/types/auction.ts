export interface Auction {
  id: string;
  title: string;
  description: string;
  seller: string;
  winner?: string | null;
  currentPriceInCents: number;
  bidCount: number;
  status: "open" | "closed";
  endsAt: string;
}
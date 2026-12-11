export type AuctionStatus = "active" | "ended" | "cancelled";

export interface Auction {
  id: string;
  title: string;
  description: string;
  currentPrice: number;
  sellerId: string;
  status: AuctionStatus;
}

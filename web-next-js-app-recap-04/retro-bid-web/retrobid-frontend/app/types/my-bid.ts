
export type MyBidStatus =
  | "leading"
  | "outbid"
  | "won"
  | "lost";

export type BidResult = {
  success?: boolean;
  error?: string;
  status?: number;
};

export type MyBid = {
  auctionId: string;
  title: string;
  highestBidInCents: number;
  currentPriceInCents: number;
  endsAt: string;
  status: MyBidStatus;
};
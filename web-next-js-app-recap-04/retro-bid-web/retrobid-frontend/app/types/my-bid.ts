
export type MyBidStatus =
  | "leading"
  | "outbid"
  | "won"
  | "lost";

export type MyBid = {
  auctionId: string;
  title: string;
  highestBidInCents: number;
  currentPriceInCents: number;
  endsAt: string;
  status: MyBidStatus;
};
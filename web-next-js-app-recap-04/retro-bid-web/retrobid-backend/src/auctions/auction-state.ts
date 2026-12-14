// Everything a client sees about the state of an auction is derived from its
// end date and its bids, at the moment of the request. Nothing here is stored.

export type AuctionStatus = "open" | "closed";
export type MyBidStatus = "leading" | "outbid" | "won" | "lost";

type BidFacts = { bidder: string; amountInCents: number };
type AuctionFacts = {
  startingPriceInCents: number;
  endsAt: Date;
  bids: BidFacts[];
};

export function getStatus(
  auction: Pick<AuctionFacts, "endsAt">,
  now: Date,
): AuctionStatus {
  return now < auction.endsAt ? "open" : "closed";
}

export function getHighestBid<T extends BidFacts>(
  bids: readonly T[],
): T | undefined {
  let highest: T | undefined;
  for (const bid of bids) {
    if (!highest || bid.amountInCents > highest.amountInCents) {
      highest = bid;
    }
  }
  return highest;
}

/** The highest bid, or the starting price while there is none. */
export function getCurrentPriceInCents(auction: AuctionFacts): number {
  return (
    getHighestBid(auction.bids)?.amountInCents ?? auction.startingPriceInCents
  );
}

/** The first bid reaches the starting price, every further bid beats the highest by at least one cent. */
export function getMinimumBidInCents(auction: AuctionFacts): number {
  const highest = getHighestBid(auction.bids);
  return highest ? highest.amountInCents + 1 : auction.startingPriceInCents;
}

/** The highest bidder of an ended auction. Open auctions and auctions without bids have no winner. */
export function getWinner(auction: AuctionFacts, now: Date): string | null {
  if (getStatus(auction, now) === "open") {
    return null;
  }
  return getHighestBid(auction.bids)?.bidder ?? null;
}

export function getMyHighestBidInCents(
  auction: AuctionFacts,
  username: string,
): number | undefined {
  const ownBids = auction.bids.filter((bid) => bid.bidder === username);
  return getHighestBid(ownBids)?.amountInCents;
}

export function getMyBidStatus(
  auction: AuctionFacts,
  username: string,
  now: Date,
): MyBidStatus {
  const isHighest = getHighestBid(auction.bids)?.bidder === username;
  if (getStatus(auction, now) === "open") {
    return isHighest ? "leading" : "outbid";
  }
  return isHighest ? "won" : "lost";
}

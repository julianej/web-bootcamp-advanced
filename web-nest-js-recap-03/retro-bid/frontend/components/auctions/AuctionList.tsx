import type { Auction } from "@/types/auction";
import AuctionCard from "./AuctionCard";

export default function AuctionList({ auctions }: { auctions: Auction[] }) {
  if (auctions.length === 0) return <div className="empty-state">No auctions found.</div>;
  return <div className="card-grid">{auctions.map((auction) => <AuctionCard key={auction.id} auction={auction} />)}</div>;
}

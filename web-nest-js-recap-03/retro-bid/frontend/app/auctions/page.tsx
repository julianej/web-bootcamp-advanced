import AuctionList from "@/components/auctions/AuctionList";
import type { Auction } from "@/types/auction";

const sampleAuctions: Auction[] = [
  { id: "1", title: "Mechanical Keyboard", description: "A well-kept mechanical keyboard.", currentPrice: 45, sellerId: "bob", status: "active" },
  { id: "2", title: "Vintage Film Camera", description: "A classic camera looking for a new owner.", currentPrice: 120, sellerId: "alice", status: "active" },
  { id: "3", title: "Studio Headphones", description: "Closed-back headphones in good condition.", currentPrice: 65, sellerId: "sam", status: "active" },
];

export default function AuctionsPage() {
  return (
    <>
      <div className="page-heading">
        <div><p className="eyebrow">THE MARKETPLACE</p><h1>Auctions</h1></div>
        <span className="muted">{sampleAuctions.length} sample listings</span>
      </div>
      <AuctionList auctions={sampleAuctions} />
      <p className="muted">These are placeholder listings. Connect this page to your NestJS API in the next step.</p>
    </>
  );
}

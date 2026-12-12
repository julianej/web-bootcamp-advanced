import type { Auction } from "@/types/auction";
import { formatPrice } from "@/lib/formatPrice";

// const sampleAuctions: Auction[] = [
//   { id: "1", title: "Mechanical Keyboard", description: "A well-kept mechanical keyboard.", currentPrice: 45, sellerId: "bob", status: "active" },
//   { id: "2", title: "Vintage Film Camera", description: "A classic camera looking for a new owner.", currentPrice: 120, sellerId: "alice", status: "active" },
//   { id: "3", title: "Studio Headphones", description: "Closed-back headphones in good condition.", currentPrice: 65, sellerId: "sam", status: "active" },
// ];

// export default function AuctionsPage() {

  
//   return (
//     <>
//     <div className="wrapper1100">
//       <div className="page-heading">
//         <div><p className="eyebrow">THE MARKETPLACE</p><h1>Auctions</h1></div>
//         <span className="muted">{sampleAuctions.length} sample listings</span>
//       </div>
//       <AuctionList auctions={sampleAuctions} />
//       <p className="muted">These are placeholder listings. Connect this page to your NestJS API in the next step.</p>
//      </div>
//     </>
    
//   );
// }


import AuctionList from "@/components/auctions/AuctionList";
import { getAuctions } from "@/lib/auctionApi";

export default async function AuctionsPage() {
  const auctions = await getAuctions();

  return (
    <main className="wrapper1100">
      <div className="page-heading">
        <div>
          <p className="eyebrow">THE MARKETPLACE</p>
          <h1>Auctions</h1>
        </div>

        <span className="muted">
          {auctions.length} listings
        </span>
      </div>

      {auctions.length > 0 ? (
        <AuctionList auctions={auctions} />
      ) : (
        <p className="muted">No auctions available yet.</p>
      )}
    </main>
  );
}

import Link from "next/link";
import type { Auction } from "@/types/auction";

export default function AuctionCard({ auction }: { auction: Auction }) {
  return (
    <article className="card">
      <span className="badge">{auction.status}</span>
      <h2>{auction.title}</h2>
      <p>{auction.description}</p>
      <p>
        <strong>
          Current bid: €{(auction.currentPriceInCents / 100).toFixed(2)}
        </strong>
      </p>
      <Link className="text-link" href={`/auctions/${auction.id}`}>View auction →</Link>
    </article>
  );
}

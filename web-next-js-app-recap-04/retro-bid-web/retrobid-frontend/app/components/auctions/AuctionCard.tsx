
import type { Auction } from "@/types/auction";
import "./styles.css";    


interface Props {
  auction: Auction;
  isClosed: boolean;
}

export default function AuctionCard({
  auction,
  isClosed,
}: Props) {

  // Convert cents into euros and format the price
  const formattedPrice = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(auction.currentPriceInCents / 100);

  return (
    <article className="auction-card">

      <div className="auction-card-header">
        <span className={`auction-status ${isClosed ? "closed" : "open"}`}>
          {isClosed ? "Ended" : "Live auction"}
        </span>

        <span className="auction-bids">
          {auction.bidCount} bids
        </span>
      </div>

      <div className="auction-card-content">
        <h2>{auction.title}</h2>

        <p className="auction-seller">
          Sold by <strong>{auction.seller}</strong>
        </p>

        <div className="auction-price">
          <span>Current price</span>
          <strong>{formattedPrice}</strong>
        </div>

        <div className="auction-card-footer">
          {isClosed ? (
            <p>
              Winner: <strong>{auction.winner || "Nobody bid"}</strong>
            </p>
          ) : (
            <p>
              Ends:{" "}
              <strong>
                {new Date(auction.endsAt).toLocaleString("de-DE")}
              </strong>
            </p>
          )}
        </div>
      </div>

    </article>
  );
}

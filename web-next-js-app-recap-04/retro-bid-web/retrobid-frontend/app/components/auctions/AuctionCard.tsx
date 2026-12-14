import type { Auction } from "@/types/auction";

interface Props {
  auction: Auction;
  isClosed: boolean;
}

export default function AuctionCard({
  auction,
  isClosed,
}: Props) {
  const formattedPrice = new Intl.NumberFormat(
    "en-US",
    {
      style: "currency",
      currency: "EUR",
    }
  ).format(auction.currentPrice / 100);

  return (
    <article className="auction-card">
      <h2>{auction.title}</h2>

      <p>Seller: {auction.seller}</p>

      <p>Current price: {formattedPrice}</p>

      <p>Bids: {auction.bidCount}</p>

      {isClosed ? (
        <p>
          Winner: {auction.winner || "Nobody bid"}
        </p>
      ) : (
        <p>
          Ends:{" "}
          {new Date(auction.endsAt).toLocaleString()}
        </p>
      )}
    </article>
  );
}
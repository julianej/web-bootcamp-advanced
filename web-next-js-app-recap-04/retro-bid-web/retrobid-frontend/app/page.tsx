import { getAuctions } from "@/lib/api";
import AuctionFilter from "./components/auctions/AuctionFilter";
import AuctionCard from "./components/auctions/AuctionCard";

interface Props {
  searchParams: Promise<{
    status?: string;
  }>;
}

export default async function HomePage({
  searchParams,
}: Props) {
  const params = await searchParams;

  // Only "closed" activates the ended auctions filter.
  const isClosed = params.status === "closed";

  const status = isClosed ? "closed" : "open";

  const auctions = await getAuctions(status);

  // Sort open auctions by earliest ending date.
  // Sort closed auctions by latest ending date.
  const sortedAuctions = [...auctions].sort(
    (a, b) => {
      const dateA = new Date(a.endsAt).getTime();
      const dateB = new Date(b.endsAt).getTime();

      return isClosed
        ? dateB - dateA
        : dateA - dateB
    }
  );

  return (
    <main>
      <h1>RetroBid</h1>

      <AuctionFilter isClosed={isClosed} />

      <h2>
        {isClosed ? "Ended Auctions" : "Open Auctions"}
      </h2>

      {sortedAuctions.length === 0 ? (
        <p>
          {isClosed
            ? "No ended auctions found."
            : "No open auctions found."}
        </p>
      ) : (
        <section className="auction-list">
          {sortedAuctions.map((auction) => (
            <AuctionCard
              key={auction.id}
              auction={auction}
              isClosed={isClosed}
            />
          ))}
        </section>
      )}
    </main>
  );
}
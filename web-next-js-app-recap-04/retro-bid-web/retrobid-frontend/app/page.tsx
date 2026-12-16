import { getAuctions } from "@/lib/api";
import AuctionFilter from "./components/auctions/AuctionFilter";
import AuctionCard from "./components/auctions/AuctionCard";
import Link from "next/link";

import Image from "next/image";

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
   <section className="hero container-start">
    <div className="relative h-[400px] w-full overflow-hidden">
      <Image
        src="/miguel-angel-sanchez-troncoso-xv56z71BEcI-unsplash.png"
        alt="Pre-owned technology products"
        sizes="(max-width: 768px) 100vw, 50vw"
        fill={true}
        className="hero-background"
      />
    </div>
      {/* <div className="hero-overlay"></div> */}

      <div className="hero-content">
        <h1>Find Your Next Retro Treasure.</h1>
        <p className="hero-copy">
          Discover pre-owned technology, place bids, and give great gear a new home.
        </p>
      </div>
    </section>

<section className="mx-auto border-b max-w-[1600px] px-4  border-neutral-200 bg-white">
      <AuctionFilter isClosed={isClosed} />

      {/* <h2>
        {isClosed ? "Ended Auctions" : "Open Auctions"}
      </h2> */}

     {sortedAuctions.length === 0 ? (
        <p>
          {isClosed
            ? "No ended auctions found."
            : "No open auctions found."}
        </p>
      ) : (
        <section className="auction-list mx-auto border-b max-w-[1600px] px-4  border-neutral-200 bg-white">
          {sortedAuctions.map((auction) => (
            <Link
              key={auction.id}
              href={`/auctions/${auction.id}`}
            >
              <AuctionCard
                auction={auction}
                isClosed={isClosed}
              />
            </Link>
          ))}
        </section>
      )}
      </section>
    </main>
  );
}
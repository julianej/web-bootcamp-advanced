
import { getAuctions } from "@/lib/api";
import Link from "next/link";
import Image from "next/image";

export type Auction = {
  id: string;
  title: string;
  description: string;
  startingPriceInCents: number;
  currentPriceInCents: number;
  bidCount: number;
  status: string;
  endsAt: string;
  imgUrl?: string;
};

export default async function AuctionsPage() {

  // 1. FETCH DATA FROM BACKEND
  const auctions = await getAuctions();

  // 2. FILTER OPEN AUCTIONS
  const openAuctions = auctions.filter(
    (auction) => auction.status === "open"
  );

  // 3. CHECK IF AUCTIONS EXIST
  const hasAuctions = openAuctions.length > 0;

  // 4. RETURN DATA TO UI
  return (
    <main className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10">

      <section className="w-full">

        {/* PAGE HEADER */}
        <header className="mb-8 sm:mb-10">
          <h1 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
            Explore Auctions
          </h1>

          <p className="mt-2 text-sm text-neutral-600 sm:text-base">
            Discover unique second-hand treasures and place your bids.
          </p>
        </header>

        {/* AUCTION COUNT */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold sm:text-xl">
            Open Auctions
          </h2>

          <span className="text-sm text-neutral-500">
            {openAuctions.length} auctions
          </span>
        </div>

        {/* AUCTIONS LIST */}
        {hasAuctions ? (

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {openAuctions.map((auction) => (

              <article
                key={auction.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition hover:border-neutral-400 hover:shadow-lg"
              >

                {/* AUCTION IMAGE */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">

                  {auction.imgUrl ? (
                    <Image
                      src={auction.imgUrl}
                      alt={auction.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-neutral-400">
                      No image available
                    </div>
                  )}

                </div>

                {/* AUCTION DETAILS */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">

                  <span className="mb-3 w-fit rounded-full border border-green-600/30 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    Open
                  </span>

                  <h3 className="mb-2 text-lg font-bold leading-snug">
                    {auction.title}
                  </h3>

                  <p className="mb-5 line-clamp-3 flex-1 text-sm leading-relaxed text-neutral-600">
                    {auction.description}
                  </p>

                  {/* PRICE INFORMATION */}
                  <div className="border-t border-neutral-200 pt-4">

                    <p className="text-xs text-neutral-500">
                      Current price
                    </p>

                    <p className="mt-1 text-xl font-bold">
                      {(auction.currentPriceInCents / 100).toFixed(2)} €
                    </p>

                    <p className="mt-1 text-xs text-neutral-500">
                      {auction.bidCount} bids
                    </p>

                  </div>

                  {/* VIEW AUCTION */}
                  <Link
                    href={`/auctions/${auction.id}`}
                    className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
                  >
                    View auction
                  </Link>

                </div>
              </article>

            ))}

          </div>

        ) : (

          /* EMPTY STATE */
          <section className="flex min-h-[300px] items-center justify-center rounded-xl border border-neutral-200 px-6 text-center">
            <div className="max-w-md">
              <h2 className="mb-3 text-xl font-bold">
                No auctions available.
              </h2>

              <p className="text-sm text-neutral-600">
                There are currently no open auctions. Check back later!
              </p>
            </div>
          </section>

        )}

      </section>
    </main>
  );
}

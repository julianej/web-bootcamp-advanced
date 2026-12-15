
import { notFound } from "next/navigation";
import { getAuctionById } from "@/lib/api";

import BidHistory from "@/app/components/bids/BidHistory";
import AuctionCountdown from "@/app/components/auctions/AuctionCountdown";
import { formatPriceInCents } from "@/lib/utils";

import Link from "next/link";
import AuctionImage from "@/app/components/auctions/AuctionImg";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function AuctionDetailsPage({
  params,
}: Props) {
  const { id } = await params;

  if (!UUID_REGEX.test(id)) {
    notFound();
  }

  const auction = await getAuctionById(id);

    // console.log("AUCTION:", auction);
    // console.log("BIDS:", auction?.bids);
    // console.log("BID COUNT:", auction?.bidCount);

  if (!auction) {
    notFound();
  }

  const formatPrice = (price: number) =>
    `${(price / 100).toFixed(2)} €`;

  return (
    <main className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-10 lg:px-16">

      {/* BACK LINK */}
      <Link
        href="/"
        className="mb-12 inline-block text-sm text-neutral-500 transition hover:text-black"
      >
        ← Back to auctions
      </Link>

      {/* HEADER */}
      <header className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row">

        <div className="min-w-0">
          <span className="mb-4 block text-xs font-semibold tracking-[0.15em] text-neutral-500">
            RETROBID / AUCTION DETAILS
          </span>

          <h1 className="max-w-4xl break-words text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            {auction.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600">
            {auction.description}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider ${
            auction.status === "open"
              ? "bg-green-100 text-green-800"
              : "bg-neutral-100 text-neutral-600"
          }`}
        >
          {auction.status}
        </span>
      </header>

      {/* CONTENT GRID */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">

        {/* MAIN CONTENT */}
        <div className="min-w-0">

    {/* AUCTION IMAGE */}
    <div className="mb-10 flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 md:aspect-[21/9]">
   
    <AuctionImage
        imageUrl={auction.imageUrl}
        title={auction.title}
      />
        </div>
          <section className="rounded-xl border border-neutral-200 p-6 md:p-8">

            <BidHistory bids={auction.bids ?? []} />
          </section>

        </div>

        {/* SIDEBAR */}
        <aside className="flex min-w-0 flex-col gap-6 lg:sticky lg:top-8">

          {/* PRICE CARD */}
          <section className="rounded-xl bg-neutral-900 p-7 text-white">

            <span className="text-xs font-medium tracking-widest text-neutral-400">
              CURRENT PRICE
            </span>

            <p className="mt-3 mb-6 break-words text-4xl font-bold tracking-tight">
              {formatPriceInCents(auction.currentPriceInCents)}
            </p>

            <div className="mb-5 h-px bg-neutral-700" />

            <div className="flex justify-between gap-4 text-sm">
              <span className="text-neutral-400">
                Starting price
              </span>

              <strong>
                {formatPrice(auction.startingPriceInCents)}
              </strong>
            </div>

            <div className="mt-5 flex justify-between gap-4 text-sm">
              <span className="text-neutral-400">
                Seller
              </span>

              <strong className="break-all text-right">
                {auction.seller}
              </strong>
            </div>

          </section>

          {/* AUCTION STATUS */}
          <section className="rounded-xl border border-neutral-200 p-6">

            <h2 className="mb-6 text-xl font-semibold tracking-tight">
              Auction Status
            </h2>

            {auction.status === "open" ? (
              <AuctionCountdown endsAt={auction.endsAt} />
            ) : auction.winner ? (
              <p className="text-sm text-neutral-700">
                Winner: {auction.winner}
              </p>
            ) : (
              <p className="text-sm text-neutral-500">
                This auction ended without bids.
              </p>
            )}

            <div className="mt-6 flex flex-col gap-2 border-t border-neutral-200 pt-5 text-sm">
              <span className="text-neutral-500">
                Ends
              </span>

              <strong>
                {new Date(auction.endsAt).toLocaleString("en-GB")}
              </strong>
            </div>

          </section>

        </aside>

      </div>
    </main>
  );
}

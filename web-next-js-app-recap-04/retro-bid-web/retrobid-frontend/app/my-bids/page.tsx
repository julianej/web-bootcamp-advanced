
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError, getMyBids } from "@/lib/api";
import Link from "next/link";

export default async function MyBidsPage() {
    
  // AUTH COOKIES JWT
  const cookieStore = await cookies();
  const token = cookieStore.get("retrobid_token")?.value;
  // Cookie is set in actions/auth.ts

  // Guest protection
  if (!token) {
    redirect("/login");
  }

  let bids;

  try {
    bids = await getMyBids(token);
  } catch (error) {
    // Expired or rejected JWT
    if (error instanceof ApiError && error.status === 401) {
      redirect("/login");
    }

    throw error;
  }

  // RENDER PAGE
  return (
    <main className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-14">

      <section className="w-full">

        {/* PAGE HEADING */}
        <h1 className="mb-6 text-2xl font-bold sm:mb-8 sm:text-3xl lg:text-4xl">
          My Bids
        </h1>

        {bids.length === 0 ? (

          /* EMPTY STATE */
          <section
            className="
              relative flex
              min-h-[360px] sm:min-h-[420px] lg:min-h-[500px]
              w-full items-center justify-center
              overflow-hidden rounded-xl
              bg-cover bg-center
              bg-[position:65%_center]
              sm:bg-[position:center]
            "
            style={{
              backgroundImage:
                "url('/marius-haakestad-hW4lgcSaaMk-unsplash.jpg')",
            }}
          >
            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/30" />

            {/* EMPTY STATE CONTENT */}
            <div className="relative z-10 mx-auto max-w-lg px-5 py-10 text-center text-white sm:px-8">

              <h2 className="mb-3 text-2xl font-bold sm:text-3xl lg:text-4xl">
                No bids yet.
              </h2>

              <p className="mx-auto mb-6 max-w-md text-sm leading-relaxed sm:text-base">
                You haven't placed any bids. Explore the auctions
                and find something worth bidding on.
              </p>

              <Link
                href="/auctions"
                className="
                  inline-flex items-center justify-center
                  rounded-md bg-white
                  px-5 py-3
                  text-sm font-semibold text-black
                  transition hover:bg-neutral-200
                  sm:px-6 sm:text-base
                "
              >
                Explore auctions
              </Link>

            </div>
          </section>

        ) : (

          /* BID LIST */
          <div className="grid grid-cols-1 gap-4 lg:gap-6">

            {bids.map((bid) => (
              <article
                key={bid.auctionId}
                className="
                  flex flex-col gap-5
                  rounded-xl border border-neutral-200
                  p-4 sm:p-6
                  md:flex-row md:items-center md:justify-between
                "
              >

                {/* BID INFORMATION */}
                <div className="min-w-0 space-y-2">

                  <h2 className="text-base font-semibold sm:text-lg">
                    <Link
                      href={`/auctions/${bid.auctionId}`}
                      className="break-words transition hover:underline"
                    >
                      {bid.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-neutral-600 sm:text-base">
                    Your highest bid:{" "}
                    <span className="font-medium text-black">
                      {(bid.highestBidInCents / 100).toFixed(2)} €
                    </span>
                  </p>

                  <p className="text-sm text-neutral-600 sm:text-base">
                    Current price:{" "}
                    <span className="font-medium text-black">
                      {(bid.currentPriceInCents / 100).toFixed(2)} €
                    </span>
                  </p>

                  <p className="text-sm text-neutral-600 sm:text-base">
                    Ends: {new Date(bid.endsAt).toLocaleString("de-DE")}
                  </p>

                </div>

                {/* BID STATUS */}
                <span
                  className="
                    w-fit shrink-0
                    rounded-full border border-neutral-300
                    px-3 py-1
                    text-xs font-medium
                    sm:text-sm
                  "
                >
                  {bid.status.charAt(0).toUpperCase() + bid.status.slice(1)}
                </span>

              </article>
            ))}

          </div>
        )}
      </section>
    </main>
  );
}

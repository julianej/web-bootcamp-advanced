
interface Bid {
  id: string;
  bidder: string;
  amountInCents: number;
  createdAt: string;
}

interface Props {
  bids: Bid[];
}

export default function BidHistory({ bids }: Props) {
  // Sort bids: highest amount first.
  const sortedBids = [...bids].sort(
    (a, b) => b.amountInCents - a.amountInCents
  );

  return (
    <section className="mt-10 w-full">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between border-b border-black pb-3">
        <h2 className="text-xl font-bold tracking-tight text-black">
          Bid History
        </h2>

        <span className="text-xs font-mono text-neutral-500">
          {sortedBids.length} {sortedBids.length === 1 ? "BID" : "BIDS"}
        </span>
      </div>

      {sortedBids.length === 0 ? (
        <div className="border border-neutral-200 bg-neutral-50 px-5 py-10 text-center">
          <p className="text-sm font-medium text-neutral-600">
            No bids have been placed on this auction yet.
          </p>
          <p className="mt-1 text-xs text-neutral-400">
            Be the first to place a bid.
          </p>
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-neutral-300 text-[11px] uppercase tracking-widest text-neutral-500">
                <th className="px-3 py-3 font-semibold">Bidder</th>
                <th className="px-3 py-3 text-right font-semibold">
                  Amount
                </th>
                <th className="px-3 py-3 text-right font-semibold">
                  Time
                </th>
              </tr>
            </thead>

            <tbody>
              {sortedBids.map((bid, index) => (
                <tr
                  key={bid.id}
                  className="border-b border-neutral-200 transition-colors hover:bg-neutral-50"
                >
                  {/* Bidder */}
                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neutral-300 text-xs font-mono text-neutral-600">
                        {index + 1}
                      </span>

                      <span className="text-sm font-semibold text-black">
                        {bid.bidder}
                      </span>
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="px-3 py-4 text-right">
                    <span className="font-mono text-sm font-bold text-black">
                      {(bid.amountInCents / 100).toLocaleString("de-DE", {
                        style: "currency",
                        currency: "EUR",
                      })}
                    </span>
                  </td>

                  {/* Timestamp */}
                  <td className="whitespace-nowrap px-3 py-4 text-right">
                    <time
                      dateTime={bid.createdAt}
                      className="text-xs text-neutral-500"
                    >
                      {new Date(bid.createdAt).toLocaleString("de-DE", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </time>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

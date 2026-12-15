import Link from "next/link";

interface Props {
  isClosed: boolean;
}

export default function AuctionFilter({
  isClosed,
}: Props) {
  return (
      <nav className="auction-filter">
        <Link
          href="/"
          className={!isClosed ? "active" : ""}
          aria-current={!isClosed ? "page" : undefined}
        >
          Open Auctions
        </Link>

        <Link
          href="/?status=closed"
          className={isClosed ? "active" : ""}
          aria-current={isClosed ? "page" : undefined}
        >
          Ended Auctions
        </Link>
      </nav>
  );
}
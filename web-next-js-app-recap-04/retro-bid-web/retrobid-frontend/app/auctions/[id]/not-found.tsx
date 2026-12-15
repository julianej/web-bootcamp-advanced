import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Auction not found</h1>

      <p>The auction you are looking for does not exist.</p>

      <Link href="/">
        Back to auctions
      </Link>
    </main>
  );
}
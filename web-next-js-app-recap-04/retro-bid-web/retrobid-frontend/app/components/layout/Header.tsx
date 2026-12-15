import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="logo">
        RetroBid
      </Link>

      <nav>
        <Link href="/">Home</Link>
        <Link href="/?status=closed">Ended Auctions</Link>
      </nav>
    </header>
  );
}
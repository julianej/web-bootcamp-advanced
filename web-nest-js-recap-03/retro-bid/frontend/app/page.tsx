import Link from "next/link";

export default function HomePage() {
  return (
    <section className="hero">
      <p className="eyebrow">BUY · SELL · BID</p>
      <h1>Good tech deserves a second round.</h1>
      <p className="hero-copy">
        Discover pre-owned technology, place bids, and give great gear a new home.
      </p>
      <div className="actions">
        <Link className="button" href="/auctions">Browse auctions</Link>
        <Link className="button button-secondary" href="/register">Create account</Link>
      </div>
    </section>
  );
}

import { getAuctions } from "@/lib/api";

export default async function HomePage() {
  const auctions = await getAuctions();

  const openAuctions = auctions.filter(
    (auction: { status: string }) => auction.status === "open"
  );

  return (
    <main>
      <h1>RetroBid</h1>

      {/* 3. Display the number of currently open auctions */}
      <h2>Currently Open Auctions</h2>
      <p>{openAuctions.length} open auctions</p>

      {/* 4. Display all available auctions */}
      <h2>All Auctions</h2>

      {auctions.map((auction: any) => (
        <article key={auction.id}>
          <h3>{auction.title}</h3>
          <p>{auction.description}</p>
          <p>
            Starting price: €
            {(auction.startingPriceInCents / 100).toFixed(2)}
          </p>
        </article>
      ))}
    </main>
  );
}
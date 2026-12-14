import { getAuctions } from "@/lib/api";

export default async function HomePage() {
  const auctions = await getAuctions();

  const openAuctions = auctions.filter(
    (auction: { status: string }) => auction.status === "open"
  );

  return (
    <main>
      <h1>RetroBid</h1>

      <section>
        <h2>Currently open auctions</h2>

        <p>{openAuctions.length}</p>
      </section>
    </main>
  );
}
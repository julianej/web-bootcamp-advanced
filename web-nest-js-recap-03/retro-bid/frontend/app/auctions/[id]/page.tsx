type AuctionDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function AuctionDetailPage({ params }: AuctionDetailPageProps) {
  const { id } = await params;

  return (
    <section className="form-card">
      <p className="eyebrow">AUCTION DETAILS</p>
      <h1>Auction {id}</h1>
      <p className="muted">Connect this route to your NestJS GET /auctions/:id endpoint to display the selected auction.</p>
    </section>
  );
}

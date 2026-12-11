"use client";

import { FormEvent, useState } from "react";

export default function BidForm({ auctionId }: { auctionId: string }) {
  const [amount, setAmount] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: POST { amount } to your NestJS endpoint for auctionId.
    alert(`Connect bidding for auction ${auctionId} to the NestJS API.`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="field"><label htmlFor="bid-amount">Your bid (€)</label><input id="bid-amount" type="number" min="0.01" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} required /></div>
      <button className="button">Place bid</button>
    </form>
  );
}

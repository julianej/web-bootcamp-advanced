"use client";

import { FormEvent, useState } from "react";

export default function AuctionForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startingPrice, setStartingPrice] = useState("1");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: POST the form values to your NestJS create-auction endpoint.
    alert("Auction form is ready. Connect it to your NestJS API next.");
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <p className="eyebrow">SELL YOUR TECH</p><h1>Create auction</h1>
      <div className="field"><label htmlFor="title">Title</label><input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required /></div>
      <div className="field"><label htmlFor="description">Description</label><textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} required /></div>
      <div className="field"><label htmlFor="price">Starting price (€)</label><input id="price" type="number" min="0.01" step="0.01" value={startingPrice} onChange={(e) => setStartingPrice(e.target.value)} required /></div>
      <button className="button">Create auction</button>
    </form>
  );
}

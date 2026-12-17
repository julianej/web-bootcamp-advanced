
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { placeBid } from "@/app/actions/bids";

type BidFormProps = {
  auctionId: string;
  startingPriceInCents: number;
  currentPriceInCents: number;
  bidCount: number;
};

export default function BidForm({
  auctionId,
  startingPriceInCents,
  currentPriceInCents,
  bidCount,
}: BidFormProps) {
    
  const router = useRouter();

  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. Calculate minimum bid
  const minimumBidInCents =
    bidCount === 0
      ? startingPriceInCents
      : currentPriceInCents + 1;

  // Format cents as euros
  const formatPrice = (cents: number) =>
    new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(cents / 100);

  // 2. Handle form submission
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    // Validate amount
    const normalizedAmount = amount.trim().replace(",", ".");

    if (!/^\d+(?:\.\d{1,2})?$/.test(normalizedAmount)) {
      setError("Please enter a valid bid amount.");
      return;
    }

    const amountInCents = Math.round(
      Number(normalizedAmount) * 100
    );

    if (
      !Number.isSafeInteger(amountInCents) ||
      amountInCents < 1
    ) {
      setError("Your bid must be greater than zero.");
      return;
    }

    // Check minimum bid before API request
    if (amountInCents < minimumBidInCents) {
      setError(
        `Your bid must be at least ${formatPrice(minimumBidInCents)}.`
      );
      return;
    }

    // 3. Send bid to server action
    setIsSubmitting(true);

    try {
      const result = await placeBid(auctionId, normalizedAmount);

      if (result.error) {
        setError(result.error);
        return;
      }

      // 4. Successful bid
      setAmount("");
      setSuccess("Your bid was placed successfully.");

      // Refresh server-rendered auction data
      router.refresh();

    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="rounded-lg border border-neutral-200 p-6 text-center">

      <h2 className="mb-4 text-xl font-bold">
        Place a Bid
      </h2>

      {/* Minimum bid */}
      <div className="mb-5">
        <p className="text-sm text-neutral-500">
          Minimum bid
        </p>

        <p className="text-2xl font-bold">
          {formatPrice(minimumBidInCents)}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Bid amount */}
        <div>
          <label
            htmlFor="bidAmount"
            className="block text-sm font-medium"
          >
            Your bid (€)
          </label>

          <input
            id="bidAmount"
            type="text"
            inputMode="decimal"
            placeholder="40.00"
            value={amount}
            onChange={(event) => {
              setAmount(event.target.value);
              setError("");
              setSuccess("");
            }}
            className="mt-2 w-full rounded-md border border-neutral-300 px-4 py-3 outline-none focus:border-black"
            disabled={isSubmitting}
          />
        </div>

        {/* Error message */}
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Success message */}
        {success && (
          <p role="status" className="text-sm text-green-700">
            {success}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-md bg-black px-5 py-3 font-medium text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Placing bid..." : "Place Bid"}
        </button>

      </form>
    </section>
  );
}

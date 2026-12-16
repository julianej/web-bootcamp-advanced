
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

const API_URL = process.env.RETROBID_API_URL;

export type CreateAuctionInput = {
  title: string;
  description: string;
  startingPrice: string;
  endsAt: string;
};

export type CreateAuctionResult = {
  error?: string;
};

export async function createAuction(
  input: CreateAuctionInput
): Promise<CreateAuctionResult> {

  // 1. Authentication
  const cookieStore = await cookies();
  const token = cookieStore.get("retrobid_token")?.value;

  if (!token) {
    redirect("/login");
  }

  // 2. Validate input again on the server
  const title = input.title.trim();
  const description = input.description.trim();
  const price = input.startingPrice.trim();

  if (!title || title.length > 120) {
    return { error: "Please enter a title (max. 120 characters)." };
  }

  if (!description || description.length > 2000) {
    return { error: "Please enter a description (max. 2000 characters)." };
  }

  if (!/^\d+(?:[.,]\d{1,2})?$/.test(price)) {
    return { error: "Please enter a valid starting price." };
  }

  const startingPriceInCents = Math.round(
    Number(price.replace(",", ".")) * 100
  );

  if (
    !Number.isSafeInteger(startingPriceInCents) ||
    startingPriceInCents <= 0
  ) {
    return { error: "Starting price must be greater than zero." };
  }

  // 3. Calculate auction end date
  let endsAt: Date;

  if (input.endsAt) {
    endsAt = new Date(input.endsAt);

    if (
      Number.isNaN(endsAt.getTime()) ||
      endsAt.getTime() <= Date.now()
    ) {
      return { error: "Auction end date must be in the future." };
    }
  } else {
    // Default: three days from now
    endsAt = new Date(
      Date.now() + 3 * 24 * 60 * 60 * 1000
    );
  }

  if (!API_URL) {
    return { error: "API_URL is not configured." };
  }

  // 4. Create auction through RetroBid API
  try {
    const response = await fetch(`${API_URL}/api/auctions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title,
        description,
        startingPriceInCents,
        endsAt: endsAt.toISOString(),
      }),
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      const message = Array.isArray(data.message)
        ? data.message.join(", ")
        : data.message;

      return {
        error: message || "Could not create auction.",
      };
    }

    if (!data.id) {
      return { error: "Auction created but no auction ID was returned." };
    }

    // 5. Refresh auction listings
    revalidatePath("/");
    revalidatePath("/auctions");

    // 6. Redirect to the new auction
    redirect(`/auctions/${data.id}`);

  } catch (error) {
    // Next.js redirect throws internally; do not swallow it.
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof error.digest === "string" &&
      error.digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }

    console.error("Create auction failed:", error);

    return { error: "Something went wrong while creating the auction." };
  }
}

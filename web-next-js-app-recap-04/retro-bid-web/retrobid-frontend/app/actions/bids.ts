// The server action should:
// 1. Read retrobid_token from cookies.
// 2. Validate the bid amount.
// 3. Send the authenticated POST request.
// 4. Interpret the actual HTTP status code.
// 5. Return the backend error message.
// 6. Revalidate /auctions/[id].


"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const API_URL = process.env.RETROBID_API_URL;

export type BidResult = {
  success?: boolean;
  error?: string;
  status?: number;
};

export async function placeBid(
  // PROPS of create-bid.dto
  auctionId: string,
  amountInEuros: string
): Promise<BidResult> {

  // 1. Authentication
  const cookieStore = await cookies();
  const token = cookieStore.get("retrobid_token")?.value;

  if (!token) {
    return {
      error: "Please sign in to place a bid.",
      status: 401,
    };
  }

  // 2. Check API configuration
  if (!API_URL) {
    return {
      error: "RetroBid API URL is not configured.",
    };
  }

  // 3. Validate euro amount
  const normalizedAmount = amountInEuros.trim().replace(",", ".");

  if (!/^\d+(?:\.\d{1,2})?$/.test(normalizedAmount)) {
    return {
      error: "Please enter a valid bid amount.",
      status: 400,
    };
  }

  const amountInCents = Math.round(
    Number(normalizedAmount) * 100
  );

  if (
    !Number.isSafeInteger(amountInCents) ||
    amountInCents < 1
  ) {
    return {
      error: "Your bid must be greater than zero.",
      status: 400,
    };
  }

  // 4. REST API REQUEST Send bid to RetroBid API
  try {
    const response = await fetch(
      `${API_URL}/api/auctions/${auctionId}/bids`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          amountInCents,
        }),
        cache: "no-store",
      }
    );

    const data = await response.json().catch(() => null);

    // 5. Handle backend errors using HTTP status
    if (!response.ok) {
      let message: string;

      switch (response.status) {
        case 400:
          message = "Your bid is invalid.";
          break;

        case 401:
          message = "Please sign in again to place a bid.";
          break;

        case 403:
          message = "You cannot bid on your own auction.";
          break;

        case 404:
          message = "This auction could not be found.";
          break;

        case 409:
          message =
            data?.message ||
            "Your bid is too low. Another bidder may have placed a higher bid.";
          break;

        default:
          message =
            data?.message || "Unable to place your bid.";
      }

      return {
        error: message,
        status: response.status,
      };
    }

    // 6. Refresh auction detail page
    revalidatePath(`/auctions/${auctionId}`);

    return {
      success: true,
      status: response.status,
    };

  } catch (error) {
    console.error("Place bid error:", error);

    return {
      error: "Could not connect to RetroBid. Please try again.",
    };
  }
}

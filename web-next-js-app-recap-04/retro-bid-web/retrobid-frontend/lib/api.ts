import { MyBid } from "@/app/types/my-bid";
import "server-only";


export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

// implement Server Component so the backend address stays private.
// This keeps the backend address private (server-side only).
const API_URL = process.env.RETROBID_API_URL || "http://localhost:4000";

export async function getAuctions() {

  //CONFIGURATION
  if (!API_URL) {
    throw new Error("API_URL is not configured");
  }

  // FETCH DATA
  const response = await fetch(`${API_URL}/api/auctions`, {
    cache: "no-store",
  });

  // RESPONSE
  if (!response.ok) {
    const errorBody = await response.text();

    console.error("API error:", errorBody);

    throw new Error(
      `Failed to fetch auctions: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}

// AUCTION by ID

export async function getAuctionById(id: string) {
  const response = await fetch(
    `${API_URL}/api/auctions/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch auction: ${response.status}`);
  }

  return response.json();
}


export async function getMyBids(token: string): Promise<MyBid[]> {
  const API_URL = process.env.RETROBID_API_URL;

  const response = await fetch(`${API_URL}/api/me/bids`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new ApiError(response.status, "Failed to fetch your bids");
  }

  return response.json();
}
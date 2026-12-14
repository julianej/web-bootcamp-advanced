import "server-only";

// implement Server Component so the backend address stays private.
// This keeps the backend address private (server-side only).
const API_URL = process.env.RETROBID_API_URL;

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
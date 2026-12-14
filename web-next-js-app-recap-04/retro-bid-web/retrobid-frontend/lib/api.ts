// implement Server Component so the backend address stays private.

const API_URL = process.env.API_URL;

export async function getAuctions() {
  if (!API_URL) {
    throw new Error("API_URL is not configured");
  }

  // FETCH DATA
  const response = await fetch(`${API_URL}/api/auctions`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch auctions");
  }

  return response.json();
}
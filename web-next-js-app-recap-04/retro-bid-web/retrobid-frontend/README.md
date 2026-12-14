This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
# initialise FRONTEND project: 
npx create-next-app@latest .

# start FRONTEND project: 
npm run dev

```

## Fetch the auction data
"The start page shows how many auctions are open right now, loaded from RetroBid"

### Start Page

- Displays the number of currently open auctions.
- Fetches auction data dynamically from the RetroBid NestJS backend through its HTTP API.
- Uses Next.js Server Components to retrieve data server-side.
- Keeps the backend API URL in `.env.local` to avoid exposing it to the browser.


API Integration

The API communication is implemented in lib/api.ts:

const API_URL = process.env.API_URL;

export async function getAuctions() {
  if (!API_URL) {
    throw new Error("API_URL is not configured");
  }

  const response = await fetch(`${API_URL}/api/auctions`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch auctions");
  }

  return response.json();
}

### Start Page

- Displays the number of currently open auctions.
- Fetches auction data dynamically from the RetroBid NestJS backend through its HTTP API.
- Uses Next.js Server Components to retrieve data server-side.
- Keeps the backend API URL in `.env.local` to avoid exposing it to the browser.

**Data source:** `GET /api/auctions` in lib/api.ts
**Backend:** `http://localhost:4000`
**Frontend:** `http://localhost:3000`



You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

# RetroBid Frontend

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, initialize the frontend project:

```bash
npx create-next-app@latest .
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## _APP/PAGE.TSX - Home Page 

The start page displays an overview of currently open auctions.

- Displays the number of currently open auctions.
- Fetches auction data dynamically from the RetroBid NestJS backend through its HTTP API.
- Uses Next.js Server Components to retrieve data server-side.
- Keeps the backend API URL in `.env.local` to avoid exposing it to the browser.

**Data source:** `GET /api/auctions` 
**API utility:** `lib/api.ts`
**TEST Api Endpoint:**.`curl -i http://localhost:4000/api/auctions`

## _LIB/API.TS Integration

The API communication is implemented in `lib/api.ts`:
The address of RetroBid comes from an environment variable that only the server reads 
with: `import "server-only"`

```ts
import "server-only"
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
```

### .ENV - Environment Variables

The backend API URL is configured in `.env.local`:
The project is a repository on GitHub. `env.example is committed`, .env.local is not.
The environment variable is accessed exclusively on the server side 
and is not exposed to the browser.


```env
API_URL=http://localhost:4000
```


## Development

You can start editing the page by modifying `app/page.tsx`. 
The page automatically updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a font family for Vercel.

## Local Development URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:4000 |


## Tailwind CSS
The project is set up as in the Next.js chapter, 
with Tailwind CSS and shadcn/ui

```bash
npx tsc --version
npm install -D "typescript@^6"
npm ls tailwindcss @tailwindcss/postcss postcss
cat postcss.config.mjs
```

## NEXT CONFIG 
configuration for your Next.js Backend application.
Cache Components stays off: 
pass --no-cache-components to create-next-app

```bash
-frontend/next.config.ts
```
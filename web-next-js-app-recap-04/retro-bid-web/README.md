# Api Set Up
![Frontend-Backend Setup](./retrobid-frontend/public/retrobid-grafic.png)


# RetroBid Web
![Frontend-Backend Setup](./retrobid-frontend/public/retrobid-grafic-get-auctions.png)


## Project Structure

```text
├── retrobid-backend/ README.md
├── retro-bid-frontend/ README.md
```

```text
retro-bid-web/
│
├── retrobid-backend/                  # NestJS Backend
│   ├── src/
│   │   ├── auctions/
│   │   ├── auth/
│   │   ├── bids/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── data/
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
│   └── README.md
│
├── retro-bid-frontend/                     # Next.js Frontend
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   └── ui/
│   ├── scripts/
│   │   └── seed.mts
│   ├── lib/
│   │   ├── api.ts
│   │   └── utils.ts
│   ├── public/
│   ├── .env.example
│   ├── .env.local
│   ├── .gitignore
│   ├── components.json
│   ├── next.config.ts
│   ├── package.json
│   └── tsconfig.json
│   └── README.md
│
└── README.md
```

### Frontend–Backend Architecture

- **Backend:** NestJS REST API (port `4000`)
- **Frontend:** Next.js App Router (port `3000`)
- **API prefix:** `/api`
- **Communication:** HTTP / JSON



### SEED SCRIPT DATA

```text
├── retro-bid-web/                     # Next.js Frontend
│   ├── app/
│   ├── components/
│   ├── scripts/
│   │   └── seed.mts
```

### DISPLAY SEED AUCTIONS
```text
├── retro-bid-web/                     # Next.js Frontend
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   ├── scripts/
│   │   └── seed.mts
```

```text
return (
    <main>
      <h1>RetroBid</h1>

      {/* 3. Display the number of currently open auctions */}
      <h2>Currently Open Auctions</h2>
      <p>{openAuctions.length} open auctions</p>

      {/* 4. Display all available auctions */}
      <h2>All Auctions</h2>

      {auctions.map((auction: any) => (
        <article key={auction.id}>
          <h3>{auction.title}</h3>
          <p>{auction.description}</p>
          <p>
            Starting price: €
            {(auction.startingPriceInCents / 100).toFixed(2)}
          </p>
        </article>
      ))}
    </main>
  );
```

- **Terminal:** node --env-file=.env.local  scripts/seed.mts


### BID HISTORY CONNECTION!
![Frontend-Backend Connection](./retrobid-frontend/public/retrobid-grafic-bid-history.png)


### Bonus: Watchlist
## Implementation Order

The Watchlist feature is implemented in five steps. Each step builds on the previous one, separating state management, data fetching, and UI functionality.

### Step 1 – Zustand Store

**Foundation**

`lib/stores/watchlist-store.ts`

- [ ] Create a Zustand store.
- [ ] Store auction IDs in an array.
- [ ] Implement `addToWatchlist()`, `removeFromWatchlist()` and `toggleWatchlist()`.
- [ ] Enable the `persist` middleware to save IDs in `localStorage`.
- [ ] Ensure the watchlist survives browser reloads.

### Step 2 – Route Handler

`app/api/watchlist/route.ts`

- [ ] Receive auction IDs from the frontend.
- [ ] Fetch current auction data from the NestJS backend.
- [ ] Return only auctions matching the requested IDs.
- [ ] Exclude withdrawn auctions.
- [ ] Use `cache: "no-store"` to ensure fresh auction data.

### Step 3 – Watch Button

`components/WatchButton.tsx`

- [ ] Implement as a Client Component (`"use client"`).
- [ ] Read and update the Zustand store.
- [ ] Display the appropriate Watch / Unwatch state.
- [ ] Reuse the component on auction cards and auction detail pages.

### Step 4 – Header Counter

`components/WatchlistCount.tsx`

- [ ] Read the number of stored auction IDs from Zustand.
- [ ] Display the watchlist count next to the Watchlist navigation link.
- [ ] Update the count immediately when an auction is added or removed.

### Step 5 – Watchlist Page

`app/watchlist/page.tsx`

- [ ] Read stored auction IDs after client-side hydration.
- [ ] Fetch current auction data from `/api/watchlist`.
- [ ] Display each auction's title, current price and status.
- [ ] Allow users to remove auctions from their watchlist.
- [ ] Handle empty watchlists and loading states.
- [ ] Ensure withdrawn auctions no longer appear in the list.

---

### Acceptance Test

- [ ] Open RetroBid as a guest.
- [ ] Add two auctions to the watchlist.
- [ ] Navigate to `/watchlist`.
- [ ] Reload the browser.
- [ ] Verify that both auctions are still displayed.
- [ ] Verify that current prices and statuses are retrieved from the backend.
- [ ] Verify that withdrawn auctions disappear from the watchlist.

# Api Set Up
![Frontend-Backend Setup](retro-bid-web/retrobid-frontend/public/retrobid-grafic.png)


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
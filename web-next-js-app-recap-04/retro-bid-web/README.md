
# RetroBid Web
![Frontend-Backend Setup](retro-bid-web/retrobid-frontend/public/retrobid-grafic.png)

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

- **Terminal:** node --env-file=.env.local  scripts/seed.mts

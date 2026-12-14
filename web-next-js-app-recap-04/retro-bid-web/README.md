## Project Structure

```text
retro-bid/
│
├── retro-bid/                         # NestJS Backend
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
│
├── retro-bid-web/                     # Next.js Frontend
│   └── retrobid-frontend/
│       ├── app/
│       │   ├── layout.tsx
│       │   ├── page.tsx
│       │   └── globals.css
│       ├── components/
│       │   └── ui/
│       ├── lib/
│       │   ├── api.ts
│       │   └── utils.ts
│       ├── public/
│       ├── .env.example
│       ├── .env.local
│       ├── .gitignore
│       ├── components.json
│       ├── next.config.ts
│       ├── package.json
│       └── tsconfig.json
│
└── README.md
```

### Frontend–Backend Architecture

- **Backend:** NestJS REST API (port `4000`)
- **Frontend:** Next.js App Router (port `3000`)
- **API prefix:** `/api`
- **Communication:** HTTP / JSON
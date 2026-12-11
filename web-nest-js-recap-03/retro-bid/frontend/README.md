# RetroBid Frontend

Next.js App Router starter for the RetroBid NestJS auction API.

## Setup

```bash
npm install
npm run dev
```

Frontend: http://localhost:3001

Set `NEXT_PUBLIC_API_URL` in `.env.local` to your NestJS API base URL.

## Important integration notes

- The auction list currently uses sample data.
- The login, profile and logout endpoint paths in `lib/auth.ts` are placeholders.
- This starter expects login to return `{ "user": { "id": "...", "username": "...", "role": "member" } }`.
- It expects a cookie-based session for `credentials: "include"`. Configure NestJS CORS and cookie settings accordingly.
- If your backend returns a JWT in JSON instead, adapt the authentication implementation. Do not store sensitive tokens in localStorage as a default.
- Frontend route guards and hidden buttons are for user experience only. Enforce all permissions in NestJS guards and service-level ownership checks.

# RetroBid Web

<img width="2506" height="1820" alt="Bildschirmfoto 2026-12-15 um 13 48 31" src="https://github.com/user-attachments/assets/fa54e45d-967e-48e1-acef-b7b34abd94d7" />


# Set Up RetroBid Web

## 1. Project Setup

- [ ] Create the Next.js project using `create-next-app`.
- [ ] Use the App Router and TypeScript.
- [ ] Install and configure Tailwind CSS.
- [ ] Set up shadcn/ui.
- [ ] Pass `--no-cache-components` to `create-next-app` to keep Cache Components disabled.
- [ ] Configure the project structure.
- [ ] Add the required npm scripts.

## 2. Backend Connection

- [ ] Configure RetroBid Web to run on port `3000`.
- [ ] Keep the RetroBid NestJS backend running on port `4000`.
- [ ] Define the backend URL in an environment variable.
- [ ] Ensure the backend URL is only accessed by server-side code.
- [ ] Add `.env.example` with the required environment variables.
- [ ] Add `.env.local` to `.gitignore`.
- [ ] Verify that the frontend can communicate with the backend.

## 3. API Integration

- [ ] Configure the API connection in `lib/api.ts`.
- [ ] Ensure every API request uses the configured backend URL.
- [ ] Fetch auction data from RetroBid.
- [ ] Retrieve the number of currently open auctions.
- [ ] Handle API errors and unsuccessful responses.
- [ ] Keep backend communication server-side.

## 4. Start Page

- [ ] Create the RetroBid Web start page.
- [ ] Fetch the current auction data from the backend.
- [ ] Display the number of currently open auctions.
- [ ] Ensure the displayed count reflects the actual backend data.

## 5. Testing & Build

- [ ] Run `npm run dev`.
- [ ] Verify that RetroBid Web starts on port `3000`.
- [ ] Verify that RetroBid API runs on port `4000`.
- [ ] Test the API connection.
- [ ] Verify that the open auction count is displayed correctly.
- [ ] Run `npm run build`.
- [ ] Fix any build errors.

## 6. GitHub & Version Control

- [ ] Create a GitHub repository for RetroBid Web.
- [ ] Configure `.gitignore`.
- [ ] Commit `.env.example`.
- [ ] Ensure `.env.local` is excluded from Git.
- [ ] Commit and push the project to

## 7.Pages

- [ ] Auction Overview (public)
- [ ] Auction New Form (Token)
- [ ] Auction ID (public) + inkl Bid Form (Token)
- [ ] Login / Register (token)
- [ ] My Bids (token)

# RetroBid Pages
<img width="1536" height="1024" alt="retrobid-grafic-bid-authentification" src="https://github.com/user-attachments/assets/c5de6e98-1dd6-4cfa-8c93-d063963aa549" />
<img width="3270" height="1768" alt="Bildschirmfoto 2026-12-16 um 18 00 15" src="https://github.com/user-attachments/assets/8b01c0f9-c1c6-4090-a078-ad0983295d47" />
<img width="2476" height="1970" alt="Bildschirmfoto 2026-12-16 um 18 03 35" src="https://github.com/user-attachments/assets/a69d9cdd-fb81-4496-bb21-907e9021c9a6" />





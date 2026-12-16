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

<img width="1536" height="1024" alt="retrobid-grafic-get-auctions" src="https://github.com/user-attachments/assets/b379102a-2e2e-444d-a788-2a71a524e84e" />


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


## Pages & Routing

### 1. Auction Overview (`/`)

- [ ] Publicly accessible.
- [ ] Fetch available auctions from the backend.
- [ ] Display auction cards with relevant information.
- [ ] Display the current number of open auctions.
- [ ] Link each auction to its detail page.

<img width="2466" height="1824" alt="Bildschirmfoto 2026-12-16 um 18 20 00" src="https://github.com/user-attachments/assets/5ee57ee2-3c75-43c0-9d10-83654f615753" />


### 2. New Auction (`/auctions/new`)

- [ ] Requires authentication.
- [ ] Display the auction creation form.
- [ ] Validate form inputs.
- [ ] Submit new auctions to the backend using the authentication token.
- [ ] Redirect to the newly created auction after successful submission.
- [ ] Handle validation and API errors.

<img width="2464" height="1846" alt="Bildschirmfoto 2026-12-16 um 18 21 21" src="https://github.com/user-attachments/assets/f0d406c1-9504-4500-8a5c-ab536df27082" />


### 3. Auction Details (`/auctions/[id]`)

- [ ] Publicly accessible.
- [ ] Fetch auction details using the auction ID.
- [ ] Display auction information, current price and end date.
- [ ] Display seller information.
- [ ] Include a bid form for authenticated users.
- [ ] Submit bids using the authentication token.
- [ ] Validate bid amounts.
- [ ] Display bid submission feedback.
- [ ] Handle unavailable or invalid auction IDs.


<img width="3506" height="1942" alt="Bildschirmfoto 2026-12-15 um 13 52 26" src="https://github.com/user-attachments/assets/7bd2b628-4474-4cd5-bed8-de15531fb362" />

### FEATURE 3. Place a Bid (`/auctions/[id]`)
<img width="2514" height="1736" alt="Bildschirmfoto 2026-12-16 um 18 41 32" src="https://github.com/user-attachments/assets/7a8a3f2e-4f2b-4d44-8715-f89196492725" />


### 4. Login (`/login`)

- [ ] Display the login form.
- [ ] Authenticate users against the backend.
- [ ] Validate login credentials.
- [ ] Store the authentication token securely.
- [ ] Redirect authenticated users after successful login.
- [ ] Display authentication errors.

<img width="2502" height="1954" alt="Bildschirmfoto 2026-12-16 um 18 56 30" src="https://github.com/user-attachments/assets/d5bde453-263d-44f8-9af3-00026f3bff37" />


### 5. Register (`/register`)

- [ ] Display the registration form.
- [ ] Collect username and password.
- [ ] Validate registration inputs.
- [ ] Submit registration data to the backend.
- [ ] Handle registration errors.
- [ ] Redirect users to login after successful registration.

### 6. My Bids (`/my-bids`)

- [ ] Requires authentication.
- [ ] Fetch the authenticated user's bids from the backend.
- [ ] Display every auction the user has bid on.
- [ ] Display the auction title with a link to its detail page.
- [ ] Display the user's highest bid.
- [ ] Display the current auction price.
- [ ] Display the auction end date.
- [ ] Display the user's bidding status (Leading / Outbid).
- [ ] Handle loading, empty and error states.

<img width="3270" height="1768" alt="Bildschirmfoto 2026-12-16 um 18 00 15" src="https://github.com/user-attachments/assets/8b01c0f9-c1c6-4090-a078-ad0983295d47" />
<img width="2476" height="1970" alt="Bildschirmfoto 2026-12-16 um 18 03 35" src="https://github.com/user-attachments/assets/a69d9cdd-fb81-4496-bb21-907e9021c9a6" />


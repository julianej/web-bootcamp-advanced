# RetroBid

**A REST API for auctioning vintage and used technology.**

RetroBid is a backend application inspired by platforms like eBay and Rebuy. It allows users to list retro technology for auction, place competing bids, and determine auction winners once the bidding period ends.

The project is part of Recap Project 3 of the Web Development Bootcamp and focuses on building a NestJS API with TypeORM, authentication, validation, business logic, and automated testing.

## Features

- **User authentication:** Register and log in using JWT authentication.
- **Auctions:** Create, retrieve, update, and manage auctions.
- **Bidding:** Place bids on active auctions.
- **Business rules:** Validate starting prices, competing bids, auction deadlines, and ownership.
- **Auction status:** Derive whether an auction is open or closed from its end date.
- **Current price:** Calculate the current price from the highest valid bid.
- **Winner determination:** Identify the highest bidder after an auction closes.
- **Authorization:** Protect routes and enforce ownership restrictions.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** NestJS
- **Language:** TypeScript
- **ORM:** TypeORM
- **Database:** SQLite
- **Authentication:** JWT
- **Validation:** class-validator, class-transformer
- **Testing:** Vitest

## Getting Started

<img width="1558" height="920" alt="Bildschirmfoto 2026-12-01 um 18 44 20" src="https://github.com/user-attachments/assets/c21f7af7-f40e-45c0-b614-439adb34637d" />

```bash
mkdir retro-bid
mkdir -p src/{config,auth,users,auctions/dto,bids/dto} test data
npx @nestjs/cli new retro-bid --directory . --skip-git
mkdir -p data
mkdir 
touch .env .gitignore
npm install @nestjs/config @nestjs/typeorm typeorm better-sqlite3
```

### Prerequisites

- Node.js
- npm
- NestJS CLI (optional)

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd retrobid
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
JWT_SECRET=your-secret-key
DATABASE_PATH=data/retrobid.sqlite
```

Never commit your `.env` file or local database files to Git.

### Run the Application

Development mode:

```bash
npm run start:dev
```

Production build:

```bash
npm run build
npm run start:prod
```

The API will be available at:

```text
http://localhost:3000
```

## API Overview

The API is organized around users, auctions, and bids.

| Resource | Description |
|---|---|
| `/auth` | Registration and login |
| `/users` | User-related operations |
| `/auctions` | Create, retrieve, and manage auctions |
| `/auctions/:id/bids` | Retrieve and place bids |

Protected endpoints require a valid JWT access token.

Include the token in the request header:

```http
Authorization: Bearer <access-token>
```

## Business Rules

RetroBid enforces its auction rules on the server.

### Auctions

- Every auction belongs to a seller.
- Every auction has a starting price and an end date.
- An auction is open while its end date is in the future.
- An auction is closed once its end date has passed.

### Bids

- A bid must meet or exceed the auction's starting price.
- Every subsequent bid must be higher than the current highest bid.
- Bids are only accepted while an auction is open.
- Sellers cannot place bids on their own auctions.
- The current price is derived from the highest valid bid.
- The winner is determined by the highest valid bid after the auction closes.

Clients cannot directly submit or overwrite derived values such as the current price, auction status, or winner.

## Testing

Run the test suite:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run end-to-end tests:

```bash
npm run test:e2e
```

Tests should cover authentication, authorization, auction ownership, bid validation, auction deadlines, and derived auction values.

## Project Structure

```text
retro-bid/
├── src/
│   ├── app.module.ts
│   ├── main.ts
│   ├── config/
│   ├── auth/
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── jwt.strategy.ts
│   ├── users/
│   │   ├── user.entity.ts
│   │   └── users.service.ts
│   ├── auctions/
│   │   ├── auction.entity.ts
│   │   ├── auctions.module.ts
│   │   ├── auctions.controller.ts
│   │   ├── auctions.service.ts
│   │   └── dto/
│   └── bids/
│       ├── bid.entity.ts
│       ├── bids.module.ts
│       ├── bids.controller.ts
│       ├── bids.service.ts
│       └── dto/
├── test/
├── data/
├── .env
├── .env.example
├── .gitignore
└── README.md
```

The application follows NestJS's modular architecture. Controllers handle HTTP requests, services enforce business rules, and TypeORM manages database persistence.

## Design Decisions

The main architectural principle is to keep business logic on the server.

- **Service-layer validation:** Domain rules are enforced in services rather than controllers.
- **Derived values:** Auction status, current price, and winner are calculated from persisted data.
- **Ownership:** Authenticated users can only perform permitted actions on resources they own.
- **Data integrity:** Database operations should protect against invalid or conflicting bids.
- **Separation of concerns:** Authentication, users, auctions, and bidding are organized into dedicated modules.

## Scope

RetroBid focuses on the auction API.

The following features are intentionally excluded from this MVP:

- Frontend application
- Payment processing
- Shipping and logistics
- Physical hardware inspection workflows

## Learning Objectives

This project explores:

- Building a NestJS application from scratch.
- Integrating TypeORM and database configuration.
- Implementing global request validation.
- Enforcing domain-specific business rules.
- Implementing JWT authentication and authorization.
- Testing critical application behavior.
- Documenting technical and architectural decisions.

---

**Project:** Recap Project 3 – RetroBid  
**Type:** Backend REST API  
**Status:** In Development

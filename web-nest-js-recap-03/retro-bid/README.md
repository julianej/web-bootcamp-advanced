<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.


## Project setup

- **User authentication:** Register and log in using JWT authentication.
- **Auctions:** Create, retrieve, update, and manage auctions.
- **Bidding:** Place bids on active auctions.
- **Business rules:** Validate starting prices, competing bids, auction deadlines, and ownership.
- **Auction status:** Derive whether an auction is open or closed from its end date.
- **Current price:** Calculate the current price from the highest valid bid.
- **Winner determination:** Identify the highest bidder after an auction closes.
- **Authorization:** Protect routes and enforce ownership restrictions.


## Architecture

# RetroBid – Project Structure

A full-stack used-tech auction application built with NestJS, Next.js, TypeScript and SQLite.

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | NestJS |
| Frontend | Next.js (App Router) |
| Language | TypeScript |
| Database | SQLite |
| ORM | TypeORM |
| Authentication | Passport JWT |
| Authorization | Guards, Roles and Ownership Checks |
| Validation | class-validator, class-transformer |
| Frontend State | React Context |
| Styling | CSS / Tailwind CSS |

---

## Project Architecture

```text
retro-bid/
│
├── backend/
│   │
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   │
│   │   ├── auth/
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.guard.ts
│   │   │   ├── strategies/
│   │   │   │   └── jwt.strategy.ts
│   │   │   └── dto/
│   │   │       ├── login.dto.ts
│   │   │       └── register.dto.ts
│   │   │
│   │   ├── users/
│   │   │   ├── users.module.ts
│   │   │   ├── users.controller.ts
│   │   │   ├── users.service.ts
│   │   │   ├── entities/
│   │   │   │   └── user.entity.ts
│   │   │   └── dto/
│   │   │
│   │   ├── auctions/
│   │   │   ├── auctions.module.ts
│   │   │   ├── auctions.controller.ts
│   │   │   ├── auctions.service.ts
│   │   │   ├── entities/
│   │   │   │   └── auction.entity.ts
│   │   │   └── dto/
│   │   │       ├── create-auction.dto.ts
│   │   │       └── update-auction.dto.ts
│   │   │
│   │   ├── bids/
│   │   │   ├── bids.module.ts
│   │   │   ├── bids.controller.ts
│   │   │   ├── bids.service.ts
│   │   │   ├── entities/
│   │   │   │   └── bid.entity.ts
│   │   │   └── dto/
│   │   │
│   │   ├── common/
│   │   │   ├── decorators/
│   │   │   │   └── roles.decorator.ts
│   │   │   ├── guards/
│   │   │   │   ├── jwt-auth.guard.ts
│   │   │   │   └── roles.guard.ts
│   │   │   └── interfaces/
│   │   │       └── jwt-payload.interface.ts
│   │   │
│   │   └── database/
│   │       └── migrations/
│   │
│   ├── data/
│   │   └── retrobid.sqlite
│   │
│   ├── test/
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
│
├── frontend/
│   │
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   │
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── register/
│   │   │       └── page.tsx
│   │   │
│   │   ├── auctions/
│   │   │   ├── page.tsx
│   │   │   ├── new/
│   │   │   │   └── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── my-auctions/
│   │   │   └── page.tsx
│   │   │
│   │   ├── my-bids/
│   │   │   └── page.tsx
│   │   │
│   │   └── admin/
│   │       └── page.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── RegisterForm.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   │
│   │   ├── auctions/
│   │   │   ├── AuctionCard.tsx
│   │   │   ├── AuctionList.tsx
│   │   │   └── AuctionForm.tsx
│   │   │
│   │   └── bids/
│   │       └── BidForm.tsx
│   │
│   ├── context/
│   │   └── AuthContext.tsx
│   │
│   ├── hooks/
│   │   └── useAuth.ts
│   │
│   ├── lib/
│   │   ├── api.ts
│   │   └── auth.ts
│   │
│   ├── types/
│   │   ├── user.ts
│   │   ├── auction.ts
│   │   └── bid.ts
│   │
│   ├── public/
│   ├── .env.local
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

---

## Authentication & Authorization Flow

### 1. Authentication

| Step | Action |
|---|---|
| 1 | User submits login credentials |
| 2 | AuthController receives the request |
| 3 | AuthService validates credentials |
| 4 | Password is verified using Argon2 |
| 5 | JWT is generated |
| 6 | Frontend receives the authenticated session |

### 2. Authorization

| Component | Responsibility |
|---|---|
| JwtStrategy | Verifies JWT and identifies the user |
| JwtAuthGuard | Protects authenticated endpoints |
| RolesDecorator | Defines required roles |
| RolesGuard | Checks user permissions |
| Ownership Check | Verifies auction ownership |

### 3. User Roles

| Role | Permissions |
|---|---|
| Member | Browse auctions, place bids, create auctions |
| Moderator | Member permissions plus moderation capabilities |

### 4. Ownership Rules

- Users can update their own auctions.
- Users can delete their own auctions.
- Users cannot modify another seller's auction.
- Auctions with existing bids cannot be deleted if prohibited by the business rules.
- Moderators can access moderation functionality according to backend policies.

---

## Environment Variables

### Backend – `.env`

```env
DATABASE_PATH=data/retrobid.sqlite
JWT_SECRET=your-long-random-secret
JWT_EXPIRES_IN=1d
PORT=3000
```

### Frontend – `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

Never expose JWT secrets or other private credentials through `NEXT_PUBLIC_` variables.

---

## Development Commands



## API Routes

All endpoints are available at:

`http://localhost:3000`

### Authentication

- **Public routes:** Registration, login and retrieving auctions.
- **Protected routes:** Creating auctions and placing bids.
- **Business rules:** Only authenticated users can perform protected actions.
- Auction ownership, bid amounts and auction status are checked by the service layer.
- 

<img width="1536" height="1024" alt="RetroBid API-Übersicht als Infografik" src="https://github.com/user-attachments/assets/cb4c174d-c81f-4381-975c-db1364c6fa9c" />



### Authentication

Protected endpoints require a valid JWT in the Authorization header.

```http
Authorization: Bearer <access_token>
```

The JWT identifies the authenticated user. The user ID is extracted from the token and used by the application to associate auctions and bids with the correct user.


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
mkdir -p data
touch .env .gitignore

npx @nestjs/cli new retro-bid --directory . --skip-git
npm install @nestjs/config @nestjs/typeorm typeorm better-sqlite3
npm install @nestjs/jwt
npm install -D @types/jsonwebtoken
npm install class-validator class-transformer
npm install @nestjs/typeorm typeorm better-sqlite3
npm install @nestjs/passport passport
```

<img width="1648" height="1074" alt="Bildschirmfoto 2026-12-03 um 12 26 19" src="https://github.com/user-attachments/assets/8e49e8a4-c349-43ea-92c7-9aee004adc2e" />


### Prerequisites

- Node.js
- npm
- NestJS CLI (optional)

### Installation

```bash
$ npm install
```

## Folder Setup 

```bash

# Create folders
mkdir -p src/auth/{dto,strategies}
mkdir -p src/users
mkdir -p src/auctions/dto
mkdir -p src/bids/dto
mkdir -p data

# Auth files
touch src/auth/auth.module.ts
touch src/auth/auth.controller.ts
touch src/auth/auth.service.ts
touch src/auth/strategies/jwt.strategy.ts
touch src/auth/dto/login.dto.ts
touch src/auth/dto/register.dto.ts

# User files
touch src/users/users.module.ts
touch src/users/users.controller.ts
touch src/users/users.service.ts
touch src/users/user.entity.ts

# Auction files
touch src/auctions/auctions.module.ts
touch src/auctions/auctions.controller.ts
touch src/auctions/auctions.service.ts
touch src/auctions/auction.entity.ts
touch src/auctions/dto/create-auction.dto.ts
touch src/auctions/dto/auction-response.dto.ts

# Bid files
touch src/bids/bids.module.ts
touch src/bids/bids.controller.ts
touch src/bids/bids.service.ts
touch src/bids/bid.entity.ts
touch src/bids/dto/create-bid.dto.ts

# Environment file
touch .env

# Verify structure
tree src

```

## Compile and run the project
```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## update the Database
```bash
$ brew install sqlite
$ retro-bid.sqlite
$ sqlite3 data/retro-bid.sqlite
sqlite>
.tables

auctions
bids
users

SELECT id, title, endsAt
FROM auctions;

UPDATE auctions
SET endsAt = datetime('now', '-1 day')
WHERE id = '34f9e246-39c8-4b19-8c70-4e09a0d01e8b';

ab62c66-d656-4aff-a29c-d2a98dd1caf7|Vintage Camera|2026-12-06 14:00:16.676
10b10bd7-2789-4840-954a-0b140064164c|Open Auction|2027-01-01 12:00:00.000
34f9e246-39c8-4b19-8c70-4e09a0d01e8b|Open Auction|2027-01-01 12:00:00.000
sqlite> 
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Observability

In production applications, observability is essential for understanding how your system behaves, detecting issues early, and maintaining reliable performance.

[NestJS Observe](https://observe.nestjs.com) automatically instruments your NestJS application, giving you deep visibility into your system with minimal setup:

- **Distributed tracing:** Follow requests across services and understand how they flow through your system.
- **Waterfall analysis:** Visualize request execution and identify slow operations, bottlenecks, and unexpected delays.
- **Performance analysis:** Analyze application performance in real time and quickly pinpoint areas that need optimization.
- **Metrics:** Track key application and infrastructure metrics to understand system health and performance trends.
- **Logging:** Centralize and correlate logs with traces and other telemetry to make debugging easier.
- **Error tracking:** Detect errors quickly and investigate their root causes with the surrounding context.
- **SLA monitoring:** Track service-level objectives and identify when your application is approaching or exceeding defined thresholds.
- **Alarms and alerts:** Set up alerts for critical errors, performance degradation, SLA violations, and other anomalies so your team can react quickly.

To add it to this project, run this and approve the code it prints at [observe.nestjs.com/link](https://observe.nestjs.com/link) - signing up for free if you have no account:

```bash
$ npx @nestjs/observe link
```

It installs `@nestjs/observe`, wires it into `AppModule` and `main.ts`, and writes the app key and secret into `.env`, which every `nest start` script (`start`, `start:dev`, `start:debug`) then loads. In production, set `OBSERVE_APP_KEY` and `OBSERVE_APP_SECRET` in the environment instead.

Or do it by hand:

```bash
$ npm install @nestjs/observe
```

Then follow the [setup guide](https://docs.nestjs.com/observability/sdk) - it takes a single import and an app key.

The free plan needs no payment details and covers 300,000 events a month. You can also browse the [live demo](https://www.observe-demo.nestjs.com/dashboard) first - the whole dashboard over a busy service's data, with nothing to install.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Auto-instrument your application with [NestJS Observe](https://observe.nestjs.com). Distributed tracing, metrics, and logging made easy. Error tracking and performance monitoring for your NestJS applications.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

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


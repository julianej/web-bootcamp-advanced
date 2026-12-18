# RetroBid

An auction API for used tech and retro hardware. Sellers list old consoles, synthesizers, and cameras with a starting price and an end date, and other users bid against each other until the auction ends. RetroBid has no frontend: everything happens through a REST API with JSON.

Built with NestJS 12, TypeORM, and SQLite. Passwords are hashed with Argon2id, and the API authenticates requests with JSON Web Tokens.

## Getting Started

You need Node.js 26 and npm.

```bash
git clone <repository-url> retrobid
cd retrobid
npm install
cp .env.example .env
```

Open `.env` and fill in `JWT_SECRET`. Any long random string works, for example the output of:

```bash
node -e "console.log(crypto.randomBytes(32).toString('base64url'))"
```

`DATABASE_PATH` can stay as it is. Then start the server:

```bash
npm run start:dev
```

The API answers on `http://localhost:3000`. On the first start, the SQLite file appears at `DATABASE_PATH`, and the tables are created from the entities.

| Script              | What it does                                          |
| ------------------- | ----------------------------------------------------- |
| `npm run start:dev` | Starts the server and restarts it when a file changes |
| `npm run build`     | Compiles to `dist/`, `npm run start:prod` runs it     |
| `npm run check`     | Checks the types, including the tests                 |
| `npm test`          | Runs the unit and integration tests                   |
| `npm run test:e2e`  | Runs the e2e tests against a database in memory       |
| `npm run lint`      | Runs oxlint                                           |

## API

Routes marked with "Token" need the header `Authorization: Bearer <accessToken>` from the login.

| Method   | Path                 | Token | Description                                                                                |
| -------- | -------------------- | ----- | ------------------------------------------------------------------------------------------ |
| `POST`   | `/auth/register`     |       | Create an account with `username` (up to 40 characters) and `password` (15 to 128)         |
| `POST`   | `/auth/login`        |       | Returns `{ "accessToken": "..." }`, valid for one hour                                     |
| `GET`    | `/auctions`          |       | Open auctions, the soonest end first. Filters: `?status=open\|closed`, `?maxPriceInCents=` |
| `GET`    | `/auctions/:id`      |       | One auction                                                                                |
| `POST`   | `/auctions`          | Token | List an item: `title`, `description`, `startingPriceInCents`, optional `endsAt`            |
| `PATCH`  | `/auctions/:id`      | Token | Change `title` or `description`, only as the seller and only before the first bid          |
| `DELETE` | `/auctions/:id`      | Token | Withdraw an auction, only as the seller and only before the first bid                      |
| `GET`    | `/auctions/:id/bids` |       | The bids of an auction, the highest first                                                  |
| `POST`   | `/auctions/:id/bids` | Token | Place a bid: `{ "amountInCents": 6000 }`                                                   |
| `GET`    | `/me/bids`           | Token | Every auction you have bid on, with your highest bid and where you stand                   |

All prices are whole cents. An auction looks like this:

```json
{
  "id": "3ea0e977-34f2-465a-89e7-e0764e3e19af",
  "title": "Commodore 64",
  "description": "Works, with box",
  "seller": "ada",
  "startingPriceInCents": 5000,
  "currentPriceInCents": 6000,
  "bidCount": 2,
  "status": "open",
  "winner": null,
  "endsAt": "2026-12-13T13:26:28.193Z",
  "createdAt": "2026-12-10T13:26:28.000Z"
}
```

An entry of `GET /me/bids` has `auctionId`, `title`, `endsAt`, `currentPriceInCents`, `myHighestBidInCents`, and `status`: `leading` or `outbid` while the auction is open, `won` or `lost` after it ended.

### Rules

| Request                                                       | Answer |
| ------------------------------------------------------------- | ------ |
| A first bid below the starting price                          | `409`  |
| A later bid that does not beat the highest bid                | `409`  |
| A bid on an auction that has ended                            | `409`  |
| A bid on your own auction                                     | `403`  |
| Changing or withdrawing someone else's auction                | `403`  |
| Changing or withdrawing your auction after the first bid      | `409`  |
| An `endsAt` in the past, or a field the route does not expect | `400`  |
| An unknown auction                                            | `404`  |

Without `endsAt`, an auction ends three days after it was created.

## Design Decisions

**The current price is computed from the bids, not stored.** The bids are the only record of what happened: placing a bid is a single insert, and there is no second value that could disagree with them. The price filter computes the price in a subquery, `COALESCE(MAX(amountInCents), startingPriceInCents)`, so the database still does the filtering. The cost is listed under known limits.

**Status and winner are derived when a client asks.** An auction is open while the current time is before `endsAt`. Nothing has to run when an auction ends: no scheduled job, no status column that could lag behind the clock.

**Auctions and bids store the username, not a relation to the user.** Usernames are public and unique, and every response shows them. Storing them directly saves a join on every list. The price of this choice: a username can never change, so RetroBid has no route to rename an account.

**`409` for a bid that is too low, not `400`.** The request is well formed. It conflicts with the current state of the auction: the same amount was valid a minute earlier. The message says what the minimum is, for example `A bid must be at least 6001 cents`.

**The checks run from the most general to the most specific.** A bid on an unknown auction answers `404`, on your own auction `403`, on an ended auction `409`, and a bid that is too low `409`. A seller bidding on their own ended auction gets `403`: that request is never allowed, whatever the time. In the same way, a stranger who tries to change an auction gets `403` before the `409` for existing bids, and so learns nothing about them.

**Your own bids live at `/me/bids`.** The user comes from the token. A username in the path, such as `/users/bob/bids`, would either repeat the token or contradict it, and checking that would be extra authorization code with no benefit.

## Known Limits

- **Two bids at the same moment can both pass.** The service reads the highest bid, compares, and saves. When two calls overlap, both read the old price, and both bids are stored: calling `placeBid()` twice with `Promise.all()` shows it every time. Through HTTP the overlap is rare, but under load it happens. A conditional `UPDATE` that checks and raises the price in one statement would close this gap.
- **Lists load every bid of every listed auction** to compute price, count, and winner. With thousands of bids per auction, a stored highest bid would be faster. There is no pagination either.
- **No protection against brute force or bid spam.** There is no rate limit on the login, and the minimum increment is one cent, so two bidders can outbid each other in one-cent steps.
- **No extension near the end.** A bid in the last second wins without giving others a chance to react. Real auction platforms often extend the end time after a late bid.
- **Tokens cannot be revoked.** A token stays valid for one hour. There is no logout and there are no refresh tokens.
- **Times come from the server clock**, and the end date is checked when a request arrives. Clients that show a countdown should use `endsAt` and expect a few seconds of difference.
- **SQLite with `synchronize: true`.** The schema follows the entities on every start, without migrations. That is fine for development, not for a database with real data.

## Tests

| Level       | Files                          | What they check                                                                                      |
| ----------- | ------------------------------ | ---------------------------------------------------------------------------------------------------- |
| Unit        | `src/**/*.spec.ts`             | The bidding rules in `BidsService` with mocks, and the derived state as pure functions               |
| Integration | `src/**/*.integration.spec.ts` | The queries against SQLite: open and closed at the current time, the price filter, cascading deletes |
| E2E         | `test/*.e2e-spec.ts`           | Every route through HTTP: status codes, validation, tokens, response shapes                          |

Each e2e test starts the application with a new database in memory, so the tests pass alone, in any order, and never touch the database of your development server.

## Project Structure

```text
src/
  auth/       registration, login, the global guard, @Public() and @CurrentUser()
  users/      the User entity and UsersService
  auctions/   auctions, their routes, and auction-state.ts with the derived values
  bids/       bids, POST and GET /auctions/:id/bids, and GET /me/bids
  common/     the @Trim() decorator for DTOs
test/         e2e tests and their helpers
Dockerfile
docker-compose.yml
.dockerignore
README.md
```


## Docker Image

![RetroBid Docker Hub](public/docker-container-images.png)
![RetroBid Docker Hub](public/docker-hub.png)

The RetroBid API is available as a Docker image on Docker Hub.

**Image:** [`julianej/retrobid:1.0`](https://hub.docker.com/r/julianej/retrobid)

Pull the image:

```bash
- 5433 is the port accessible from your Mac.
- 5432 is the PostgreSQL port inside the container.
docker pull julianej/retrobid:1.0
```

Run the container:

```bash
docker run --rm \
  --name retrobid \
  -p 4000:4000 \
  -e PORT=4000 \
  -e DATABASE_URL="your-database-url" \
  -e JWT_SECRET="your-jwt-secret" \
  julianej/retrobid:1.0
```

The API is then available at:

`http://localhost:4000`

## Docker Production Image
<img width="2532" height="1430" alt="Bildschirmfoto 2026-12-18 um 17 38 25" src="https://github.com/user-attachments/assets/96362819-5137-402d-b479-b562cffad5c7" />
<img width="3484" height="2114" alt="Bildschirmfoto 2026-12-18 um 18 05 21" src="https://github.com/user-attachments/assets/292e30f4-80c9-4e90-9953-fd8d35ae63ef" />

<img width="3486" height="2174" alt="Bildschirmfoto 2026-12-18 um 19 11 01" src="https://github.com/user-attachments/assets/bfa791c8-8b64-479c-9aae-fdd45638c867" />

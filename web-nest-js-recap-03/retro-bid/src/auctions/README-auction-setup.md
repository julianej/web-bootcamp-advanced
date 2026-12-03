## Auction Setup
### 1. Generate Modules, Controllers and Services

# Auctions
nest generate module auctions
nest generate controller auctions
nest generate service auctions

# Auction files
touch src/auctions/auctions.module.ts
touch src/auctions/auctions.controller.ts
touch src/auctions/auctions.service.ts
touch src/auctions/auction.entity.ts
touch src/auctions/dto/create-auction.dto.ts
touch src/auctions/dto/auction-response.dto.ts

### 2. Create an Auction

To create a new auction, send a `POST` request to:

```http
POST /auctions
```

**Authentication:** JWT Bearer token required.

**Request Headers:**

```http
Authorization: Bearer <your-jwt-token>
Content-Type: application/json
```

**Request Body:**

```json
{
  "title": "Vintage Nintendo Game Boy",
  "description": "Original Game Boy in good condition.",
  "startingPriceInCents": 5000
}
```

The `endsAt` field is optional. If omitted, the auction automatically ends three days after its creation.

### Get All Auctions

Retrieve all available auctions:

```http
GET /auctions
```

**Authentication:** Not required.

### Get Auction Details

Retrieve a specific auction by its ID:

```http
GET /auctions/:id
```

**Authentication:** Not required.

### Auction Validation

The API validates auction data before creation:

- A title is required.
- A description is required.
- The starting price must be a valid positive amount in cents.
- If `endsAt` is provided, it must be a future date.
- If `endsAt` is omitted, the default end date is three days after creation.

### Example Error Responses

**400 Bad Request** – Invalid auction data or an end date in the past.

**401 Unauthorized** – Missing or invalid JWT token.

**404 Not Found** – Auction does not exist.

### Example Auction Response

```json
{
  "id": "auction-uuid",
  "title": "Vintage Nintendo Game Boy",
  "description": "Original Game Boy in good condition.",
  "startingPriceInCents": 5000,
  "createdAt": "2026-12-03T10:00:00.000Z",
  "endsAt": "2026-12-06T10:00:00.000Z"
}
```

**Note:** Prices are stored and returned in cents to avoid floating-point precision issues.


### Auction Status
```text
Every auction response includes a `status` field that is calculated automatically based on its `endsAt` timestamp.

1. Update auction-response.dto.ts
2. Update toResponseDto() in auctions.service.ts
3. Test GET /auctions

| Status | Condition |
|---|---|
| `open` | Current time is before `endsAt` |
| `closed` | Current time is equal to or after `endsAt` |

**Example response:**

```json
{
  "id": "auction-uuid",
  "title": "Vintage Game Boy",
  "status": "open",
  "endsAt": "2026-12-06T10:00:00.000Z"
}
```

<img width="2832" height="1524" alt="Bildschirmfoto 2026-12-03 um 16 05 22" src="https://github.com/user-attachments/assets/93f4ce1b-97ab-4e75-9673-8645d6344939" />



### 3. Browse Auctions
```text

Retrieve and filter auctions based on their status and current price.

**Endpoint:** `GET /auctions`
http://localhost:3000/auctions

| Request | Behaviour |
|---|---|
| `GET /auctions` | Returns open auctions, sorted by soonest ending date first |
| `GET /auctions?status=open` | Returns open auctions, sorted by soonest ending date first |
| `GET /auctions?status=closed` | Returns closed auctions, sorted by most recently ended first |
| `GET /auctions?maxPriceInCents=5000` | Returns auctions with a current price of 5,000 cents or less |
| `GET /auctions?status=open&maxPriceInCents=5000` | Returns open auctions with a current price of 5,000 cents or less |
| `GET /auctions?status=invalid` | Returns `400 Bad Request` for an invalid status |

**Notes:**
- The default status is `open`.
- Auction status is calculated automatically based on `endsAt`.
- An auction is `open` before its `endsAt` date and `closed` once that date is reached.
- The current price is the highest bid, or the starting price if no bids have been placed.
- Price filtering and sorting are performed at database level.
- Prices are represented in cents (e.g. `5000` = €50.00).
```

```json
{
  "id": "auction-uuid",
  "title": "Vintage Game Boy",
  "status": "open",
  "currentPriceInCents": 3000,
  "endsAt": "2026-12-06T10:00:00.000Z"
}
```

<img width="2848" height="1546" alt="Bildschirmfoto 2026-12-03 um 18 54 49" src="https://github.com/user-attachments/assets/0b264952-59de-43a3-a28d-a69547293a69" />

<img width="2848" height="1524" alt="Bildschirmfoto 2026-12-03 um 18 53 34" src="https://github.com/user-attachments/assets/a4de0a97-8383-4a64-8163-aa86147f8d79" />



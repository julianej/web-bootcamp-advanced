## Auction Setup


### 3. Generate Modules, Controllers and Services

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

### 2. Get All Auctions

Retrieve all available auctions:

```http
GET /auctions
```

**Authentication:** Not required.

### 3. Get Auction Details

Retrieve a specific auction by its ID:

```http
GET /auctions/:id
```

**Authentication:** Not required.

### 4. Auction Validation

The API validates auction data before creation:

- A title is required.
- A description is required.
- The starting price must be a valid positive amount in cents.
- If `endsAt` is provided, it must be a future date.
- If `endsAt` is omitted, the default end date is three days after creation.

### 5. Example Error Responses

**400 Bad Request** – Invalid auction data or an end date in the past.

**401 Unauthorized** – Missing or invalid JWT token.

**404 Not Found** – Auction does not exist.

### 6. Example Auction Response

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
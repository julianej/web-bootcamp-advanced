## Final Integration Test: Auction Expiration

### Step 1 — Create an auction without `endsAt`

First, log in and set your JWT:

```bash
TOKEN="YOUR_ACCESS_TOKEN"
```

Create an auction without providing `endsAt`:

```bash
curl -i -X POST http://localhost:3000/auctions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Vintage Camera",
    "description": "Classic camera in excellent condition.",
    "startingPriceInCents": 15000
  }'
```

**Expected:** `201 Created`

Example response:

```json
{
  "id": "generated-uuid",
  "title": "Vintage Camera",
  "description": "Classic camera in excellent condition.",
  "startingPriceInCents": 15000,
  "createdAt": "2026-12-02T17:00:00.000Z",
  "endsAt": "2026-12-05T17:00:00.000Z",
  "seller": "ada"
}
```

Copy the returned auction `id`.

### Step 2 — Try creating an auction with an expired date

```bash
curl -i -X POST http://localhost:3000/auctions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Expired Auction",
    "description": "This auction should not be created.",
    "startingPriceInCents": 1000,
    "endsAt": "2020-01-01T12:00:00.000Z"
  }'
```

**Expected:** `400 Bad Request`

The auction must not be saved.

### Step 3 — Retrieve the first auction without a token

Replace `YOUR_AUCTION_ID` with the ID copied in Step 1.

```bash
curl -i http://localhost:3000/auctions/YOUR_AUCTION_ID
```

**Expected:** `200 OK`

No Authorization header is required.

The response should contain the original auction:

```json
{
  "id": "generated-uuid",
  "title": "Vintage Camera",
  "description": "Classic camera in excellent condition.",
  "startingPriceInCents": 15000,
  "createdAt": "2026-12-02T17:00:00.000Z",
  "endsAt": "2026-12-05T17:00:00.000Z",
  "seller": "ada"
}
```

### Step 4 — Verify the expiration calculation

The difference between `endsAt` and `createdAt` must be exactly three days:

```text
endsAt = createdAt + 3 days

3 days = 72 hours = 259,200,000 milliseconds
```

Both timestamps should represent the same time of day, three calendar days apart.

### Final Acceptance Criteria

- [ ] Auction creation without `endsAt` returns `201`.
- [ ] `createdAt` is automatically generated.
- [ ] `endsAt` defaults to three days after `createdAt`.
- [ ] Auction creation with a past `endsAt` returns `400`.
- [ ] Invalid auction is not saved.
- [ ] `GET /auctions/:id` works without a JWT.
- [ ] The original auction is returned with `200`.
- [ ] The returned `endsAt` is exactly three days after `createdAt`.
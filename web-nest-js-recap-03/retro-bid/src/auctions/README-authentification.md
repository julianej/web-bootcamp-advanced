## Test: Create Auction (Authentication & Seller Validation)

Set your JWT access token after logging in:

```bash
TOKEN="YOUR_ACCESS_TOKEN"
```

### Test A — Create auction without a token

```bash
curl -i -X POST http://localhost:3000/auctions \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Vintage Camera",
    "description": "Classic camera",
    "startingPriceInCents": 15000
  }'
```

**Expected:** `401 Unauthorized`

### Test B — Create auction with a seller field

The seller must come from the authenticated user's JWT, not the request body.

```bash
curl -i -X POST http://localhost:3000/auctions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Vintage Camera",
    "description": "Classic camera",
    "startingPriceInCents": 15000,
    "seller": "someone-else"
  }'
```

**Expected:** `400 Bad Request`

### Test C — Create auction with a valid token

```bash
curl -i -X POST http://localhost:3000/auctions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Vintage Camera",
    "description": "Classic camera",
    "startingPriceInCents": 15000
  }'
```

**Expected:** `201 Created`

Example response:

```json
{
  "id": "generated-uuid",
  "title": "Vintage Camera",
  "description": "Classic camera",
  "startingPriceInCents": 15000,
  "createdAt": "2026-12-02T17:00:00.000Z",
  "endsAt": "2026-12-05T17:00:00.000Z",
  "seller": "ada"
}
```

### Acceptance Criteria

- [ ] Requests without a JWT return `401 Unauthorized`.
- [ ] Requests with an invalid JWT return
- [ ] Requests without a JWT return 401 Unauthorized.
- [ ] Requests containing a seller field return 400 Bad Request.
- [ ] The response includes the auction ID, creation date, expiration date, and seller username.
- [ ] Requests without a JWT return 401 Unauthorized.
- [ ] The seller is automatically assigned from the JWT.
- [ ] If endsAt is omitted, the auction expires three days after creation.
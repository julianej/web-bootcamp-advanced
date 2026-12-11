## Test: Get Auctions (Public Endpoints)

Both GET endpoints are publicly accessible and do not require authentication.

### Test A — Get all auctions (without token)

```bash
curl -i http://localhost:3000/auctions
```

**Expected:** `200 OK`

Example response:

```json
[
  {
    "id": "generated-uuid",
    "title": "Vintage Camera",
    "description": "Classic camera",
    "startingPriceInCents": 15000,
    "createdAt": "2026-12-02T17:00:00.000Z",
    "endsAt": "2026-12-05T17:00:00.000Z",
    "seller": "ada"
  }
]
```


<img width="2840" height="1528" alt="Bildschirmfoto 2026-12-03 um 11 59 04" src="https://github.com/user-attachments/assets/ec0108d3-6769-4e45-9707-c4ff36edf938" />


### Test B — Get one auction (without token)

Replace `YOUR_AUCTION_ID` with an existing auction UUID.

```bash
curl -i http://localhost:3000/auctions/YOUR_AUCTION_ID
```

**Expected:** `200 OK`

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



### Test C — Get an unknown auction ID

Use a valid UUID that does not exist in the database.

```bash
curl -i http://localhost:3000/auctions/00000000-0000-4000-8000-000000000000
```

**Expected:** `404 Not Found`

### Test D — Get an auction with an invalid UUID

```bash
curl -i http://localhost:3000/auctions/not-a-uuid
```

**Expected:** `400 Bad Request`

### Acceptance Criteria

- [ ] `GET /auctions` works without authentication.
- [ ] `GET /auctions/:id` works without authentication.
- [ ] Existing auction returns `200 OK`.
- [ ] Unknown but valid UUID returns `404 Not Found`.
- [ ] Invalid UUID returns `400 Bad Request`.
- [ ] Responses use the auction response DTO.
- [ ] Response includes the seller's username.
- [ ] No JWT token is required for either GET endpoint.

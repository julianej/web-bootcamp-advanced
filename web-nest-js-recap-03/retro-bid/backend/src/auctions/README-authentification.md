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

<img width="2838" height="1522" alt="Bildschirmfoto 2026-12-03 um 10 45 33" src="https://github.com/user-attachments/assets/6e007ca1-5485-4c47-8976-c3f38bb48099" />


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

<img width="2844" height="1534" alt="Bildschirmfoto 2026-12-03 um 10 43 48" src="https://github.com/user-attachments/assets/64ab550d-3bcb-4baa-8108-e34810727281" />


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

<img width="2848" height="1524" alt="Bildschirmfoto 2026-12-03 um 10 43 40" src="https://github.com/user-attachments/assets/b44dbe6d-4010-42ca-8299-9fea51adfdf3" />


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
<<<<<<< HEAD
- [ ] If endsAt is omitted, the auction expires three days after creation.
=======
- [ ] Authenticated users can create auctions with 201 Created.
>>>>>>> d323c1636f44b6c1a376d4981e3ec175ecd14a0d

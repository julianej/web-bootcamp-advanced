


## Challenge 0/5 – Manage Your Listings

### PATCH `/api/auctions/:id`

Update the title, description, or both fields of an existing auction.

```json
{
  "id": "3874042d-98df-4d8d-8698-857a23ded873",
  "title": "Open Auction",
  "description": "Testing open status",
  "startingPriceInCents": 8000,
  "currentPriceInCents": 8000,
  "bidCount": 0,
  "createdAt": "2026-12-04T13:36:33.435Z",
  "endsAt": "2027-01-01T12:00:00.000Z",
  "status": "open",
  "seller": "bob"
} ```

**Authorization:** Required – Bearer Token

**Allowed fields:**
- `title`
- `description`

**Restrictions:**
- Only the seller can update their auction.
- Auctions with existing bids cannot be updated.
- `startingPriceInCents` and `endsAt` cannot be changed.

**Example request:**

```json
{
  "title": "Updated Open Auction",
  "description": "Updated auction description"
}
```

### DELETE `/api/auctions/:id`

Withdraw an existing auction.

**Authorization:** Required – Bearer Token

**Restrictions:**
- Only the seller can withdraw their auction.
- Auctions with existing bids cannot be deleted.
- Successfully deleted auctions return `404` on subsequent requests.

### Acceptance Test Cases

| # | Test case | Expected status |
|---|---|---:|
| 1 | Bob updates the title of his own auction | `200 OK` |
| 2 | Bob updates the description of his own auction | `200 OK` |
| 3 | Bob updates both title and description | `200 OK` |
| 4 | Ada tries to update Bob's auction | `403 Forbidden` |
| 5 | Update request includes `startingPriceInCents` | `400 Bad Request` |
| 6 | Update

### Bruno Test Case
<img width="2842" height="1534" alt="Bildschirmfoto 2026-12-04 um 14 37 31" src="https://github.com/user-attachments/assets/cada89eb-0893-4b05-a1ce-a15e03905238" />
<img width="2842" height="1526" alt="Bildschirmfoto 2026-12-04 um 15 29 37" src="https://github.com/user-attachments/assets/c8e3d30b-618d-44a0-b437-51bb07e36948" />
<img width="1640" height="908" alt="Bildschirmfoto 2026-12-04 um 15 32 42" src="https://github.com/user-attachments/assets/d473c2f6-95ff-45dc-ab7b-4583740d7d00" />



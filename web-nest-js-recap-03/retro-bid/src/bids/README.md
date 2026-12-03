### Bids Module

The Bids module handles auction bidding, including bid validation, business rules, and bid retrieval.

**File structure**

```text
src/
└── bids/
    ├── bids.module.ts
    ├── bids.controller.ts
    ├── bids.service.ts
    ├── bid.entity.ts
    └── dto/
        ├── create-bid.dto.ts
        └── bid-response.dto
```

## 7. Acceptance Test

The following scenario verifies the bidding rules and expected HTTP status codes.

| User | Bid / Action | Expected Status | Reason |
|---|---|---|---|
| ada | Creates auction at 5000 cents | `201` | Auction created |
| bob | Bids 4000 cents | `409` | Below starting price |
| bob | Bids 5000 cents | `201` | First valid bid |
| eve | Bids 5000 cents | `409` | Not strictly higher than current bid |
| eve | Bids 6000 cents | `201` | Higher than current bid |
| ada | Places any bid on own auction | `403` | Bidding on own auction is forbidden |

<<<<<<< HEAD

### bob | Bids 4000 cents | `409` | Below starting price |
```text
if 404 NOT FOUND than check your app.module and import: BidsModule
```
=======
>>>>>>> 67e4f5f2e86737157d30eb976e1d60cedbec7351

### bob | Bids 4000 cents | `409` | Below starting price |
```text
if 404 NOT FOUND than check your app.module and import: BidsModule
```

<img width="2848" height="1548" alt="Bildschirmfoto 2026-12-03 um 13 41 56" src="https://github.com/user-attachments/assets/644549b0-1b2b-42e4-a10b-83789ce86639" />


### bob | Bids 5000 cents | `201` | = starting price |
```text
if bid with 4000 goes through and 5000 seller NOT FOUND, than check your service.ts and jwt.strategy

 // 2. Find seller.
    const seller = await this.usersRepository.findOneBy({
      id: userId,
    });
```

<img width="2828" height="1520" alt="Bildschirmfoto 2026-12-03 um 15 00 42" src="https://github.com/user-attachments/assets/4261a0c3-52ad-4146-9e46-86aa37777620" />
<img width="2844" height="1546" alt="Bildschirmfoto 2026-12-03 um 15 12 11" src="https://github.com/user-attachments/assets/a9d28a21-7267-4a73-9246-29bc16f06aff" />



### Final Auction Response
After all successful bids, `GET /auctions/:id` should return:

```json
{
  "currentPriceInCents": 6000,
  "bidCount": 2
}
```

<img width="2844" height="1526" alt="Bildschirmfoto 2026-12-03 um 15 21 10" src="https://github.com/user-attachments/assets/386e0efe-8d6c-4c45-8051-19ee8d090d45" />
<img width="2818" height="1520" alt="Bildschirmfoto 2026-12-03 um 15 21 29" src="https://github.com/user-attachments/assets/63daa846-08e5-48e3-b480-26c7a173157e" />



### Additional Checks

- `GET /auctions/:id/bids` returns all bids, ordered by amount (highest first).
- Bids on ended auctions return `409 Conflict`.
- Bids on unknown auctions return `404 Not Found`.
- Every successful bid response (`201 Created`) includes the bidder's username.
- All bidding business rules are implemented in `BidsService`, not in the controller.

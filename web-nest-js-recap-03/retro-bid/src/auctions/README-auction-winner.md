## Testing Auction Winner

### Goal
Verify that the correct bidder is identified as the winner when an auction ends.

### Test Scenarios

| # | Scenario | Expected Result |
|---|---|---|
| 1 | Auction has no bids | No winner (`null`) |
| 2 | Auction has one bid | The only bidder is the winner |
| 3 | Auction has multiple bids | The bidder with the highest bid is the winner |
| 4 | Two bids have different amounts | The highest bid determines the winner |
| 5 | Auction is still open | No winner is returned |
| 6 | Auction is closed | Winner is returned based on the highest valid bid |
| 7 | Highest bidder places multiple bids | The bidder is still identified correctly |
| 8 | Auction does not exist | `404 Not Found` |

### Example Test Data

**Auction**
- Starting price: 5,000 cents
- Status: Closed

**Bids**

| Bidder | Amount |
|---|---:|
| Ada | 5,000 cents |
| Bob | 6,000 cents |
| Eve | 8,000 cents |

**Expected Winner:** Eve

### Acceptance Criteria

- [ ] An auction without bids has no winner.
- [ ] The highest valid bid determines the winner.
- [ ] The winner is associated with the correct user.
- [ ] An open auction does not have a confirmed winner.
- [ ] A closed auction returns the correct winner.
- [ ] The winner information is included in the auction response.
- [ ] Winner calculation is handled by the service layer.

### Important

`getWinner()` is a private helper method. Test it indirectly through the public service method or API endpoint that uses it, rather than calling it directly.

## Testing Bid Status & Auction Winner

### Goal

Verify that bidders see the correct status (`leading`, `outbid`, `won`) across their auctions and that ended auctions correctly display their winner.

### Test Setup

Register or use these users:
- `ada` – creates auctions
- `bob` – bidder
- `eve` – bidder

### 1. Create Two Auctions

Log in as `ada` and create two auctions:

| Auction | Seller | Starting Price |
|---|---|---:|
| Auction A | ada | 5,000 cents |
| Auction B | ada | 5,000 cents |

Save both auction IDs.

### 2. Place Bids

Log in as `bob` and `eve` and place bids so that each bidder leads one auction.

Example:

| Auction | Bidder | Bid | Expected Status |
|---|---|---:|---|
| A | bob | 6,000 | outbid |
| A | eve | 7,000 | leading |
| B | eve | 6,000 | outbid |
| B | bob | 7,000 | leading |

### 3. Check Bidder Lists

Request the auction list for each bidder using their authentication token.

**As `bob`:**
- [ ] Auction A → `outbid`
- [ ] Auction B → `leading`
- [ ] Exactly one `leading` and one `outbid`

**As `eve`:**
- [ ] Auction A → `leading`
- [ ] Auction B → `outbid`
- [ ] Exactly one `leading` and one `outbid`

### 4. Check Auction Winners

After both auctions have ended, request their details.

| Auction | Expected Winner |
|---|---|
| Auction A | eve |
| Auction B | bob |

- [ ] Auction A displays `eve` as the winner.
- [ ] Auction B displays `bob` as the winner.
- [ ] The winner is determined by the highest valid bid.

### 5. Check Final Bidder Lists

Request the auction list again for both bidders.

**As `bob`:**

| Auction | Expected Status |
|---|---|
| Auction A | `outbid` |
| Auction B | `won` |

**As `eve`:**

| Auction | Expected Status |
|---|---|
| Auction A | `won` |
| Auction B | `outbid` |

### Acceptance Criteria

- [ ] Each bidder has one `leading` and one `outbid` auction before the auctions end.
- [ ] The highest bidder is identified correctly.
- [ ] Ended auctions display their winner.
- [ ] The winning bidder sees `won` in their auction list.
- [ ] The losing bidder continues to see `outbid`.
- [ ] Bid statuses update correctly when a new highest bid is placed.
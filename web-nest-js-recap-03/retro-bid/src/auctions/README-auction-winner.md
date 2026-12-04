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
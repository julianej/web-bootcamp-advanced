import {
  getCurrentPriceInCents,
  getMinimumBidInCents,
  getMyBidStatus,
  getStatus,
  getWinner,
} from "./auction-state.js";

const now = new Date("2026-12-10T12:00:00Z");
const open = new Date("2026-12-10T12:00:01Z");
const ended = new Date("2026-12-10T12:00:00Z");

function auction(endsAt: Date, ...bids: [string, number][]) {
  return {
    startingPriceInCents: 5000,
    endsAt,
    bids: bids.map(([bidder, amountInCents]) => ({ bidder, amountInCents })),
  };
}

describe("auction state", () => {
  it("is open before endsAt and closed from endsAt on", () => {
    expect(getStatus({ endsAt: open }, now)).toBe("open");
    expect(getStatus({ endsAt: ended }, now)).toBe("closed");
  });

  it("costs the starting price until the first bid, then the highest bid", () => {
    expect(getCurrentPriceInCents(auction(open))).toBe(5000);
    expect(
      getCurrentPriceInCents(auction(open, ["bob", 5000], ["eve", 6000])),
    ).toBe(6000);
  });

  it("accepts the starting price as the first bid, then only more than the highest", () => {
    expect(getMinimumBidInCents(auction(open))).toBe(5000);
    expect(getMinimumBidInCents(auction(open, ["bob", 5000]))).toBe(5001);
  });

  it("has a winner only once it has ended and has bids", () => {
    expect(getWinner(auction(open, ["bob", 5000]), now)).toBeNull();
    expect(getWinner(auction(ended), now)).toBeNull();
    expect(getWinner(auction(ended, ["bob", 5000], ["eve", 6000]), now)).toBe(
      "eve",
    );
  });

  it("tells each bidder whether they lead, were outbid, won, or lost", () => {
    const running = auction(open, ["bob", 5000], ["eve", 6000]);
    const finished = auction(ended, ["bob", 5000], ["eve", 6000]);

    expect(getMyBidStatus(running, "eve", now)).toBe("leading");
    expect(getMyBidStatus(running, "bob", now)).toBe("outbid");
    expect(getMyBidStatus(finished, "eve", now)).toBe("won");
    expect(getMyBidStatus(finished, "bob", now)).toBe("lost");
  });
});

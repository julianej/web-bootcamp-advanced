"use client";

import { useEffect, useState } from "react";

interface Props {
  endsAt: string;
}

export default function AuctionCountdown({ endsAt }: Props) {
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  useEffect(() => {
    const endTime = new Date(endsAt).getTime();

    const updateCountdown = () => {
      const remaining = Math.max(
        0,
        endTime - Date.now()
      );

      setTimeLeft(remaining);
    };

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [endsAt]);

  if (timeLeft === null) {
    return <p>Calculating time left...</p>;
  }

  if (timeLeft === 0) {
    return <p>Auction time has ended.</p>;
  }

  const totalSeconds = Math.floor(timeLeft / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return (
    <p>
      Time left: {days}d {hours}h {minutes}m {seconds}s
    </p>
  );
}

"use client";

import { useFlightPlanStore } from "@/lib/stores/flightPlanStore";

export default function FlightPlanCount() {

  console.log("FlightPlanCount rendered");

  // Subscribe only to the number of selected deliveries.
  const count = useFlightPlanStore(
    (state) => state.deliveryIds.length
  );

  return (
    <span className="rounded-full bg-primary px-3 py-1 text-sm text-primary-foreground">
      Flight plan: {count}
    </span>
  );
}
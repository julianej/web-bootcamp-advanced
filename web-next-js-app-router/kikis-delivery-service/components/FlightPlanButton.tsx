
"use client";

import { useFlightPlanStore } from "@/lib/stores/flightPlanStore";


type FlightPlanButtonProps = {
  deliveryId: string;
};

export default function FlightPlanButton({
  deliveryId,
}: FlightPlanButtonProps) {

  console.log("FlightPlanButton rendered:", deliveryId);

  // Select only whether this delivery is in the plan.
  const isInPlan = useFlightPlanStore((state) =>
    state.deliveryIds.includes(deliveryId)
  );

  // Select only the actions needed.
  const addToPlan = useFlightPlanStore(
    (state) => state.addToPlan
  );

  const removeFromPlan = useFlightPlanStore(
    (state) => state.removeFromPlan
  );

  const handleClick = () => {
    if (isInPlan) {
      removeFromPlan(deliveryId);
    } else {
      addToPlan(deliveryId);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="rounded-lg border px-3 py-2 text-sm transition hover:bg-gray-100"
    >
      {isInPlan
        ? "Remove from flight plan"
        : "Add to flight plan"}
    </button>
  );
}

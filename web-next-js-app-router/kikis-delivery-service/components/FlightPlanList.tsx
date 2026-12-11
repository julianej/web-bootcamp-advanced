
"use client";

import { useFlightPlanStore } from "@/lib/stores/flightPlanStore";


type Delivery = {
  id: string | number;
  pickup: string;
  destination: string;
  status: string;
};

type FlightPlanListProps = {
  deliveries: Delivery[];
};

export default function FlightPlanList({
  deliveries,
}: FlightPlanListProps) {

  // Select the planned delivery IDs from Zustand.
  const deliveryIds = useFlightPlanStore(
    (state) => state.deliveryIds
  );

  // Select the clearPlan action.
  const clearPlan = useFlightPlanStore(
    (state) => state.clearPlan
  );

  // Only keep deliveries whose IDs are in the flight plan.
  const plannedDeliveries = deliveries.filter((delivery) =>
    deliveryIds.includes(String(delivery.id))
  );

  return (
    <section>
      {plannedDeliveries.length === 0 ? (
        <p>No deliveries planned yet.</p>
      ) : (
        <>
          <div>
            {plannedDeliveries.map((delivery) => (
              <article key={delivery.id}>
                <h2>{delivery.pickup}</h2>
                <p>Destination: {delivery.destination}</p>
                <p>Status: {delivery.status}</p>
              </article>
            ))}
          </div>

          <button onClick={clearPlan}>
            Clear flight plan
          </button>
        </>
      )}
    </section>
  );
}

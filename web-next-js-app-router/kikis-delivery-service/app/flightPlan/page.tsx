
import { getAllDeliveries } from "@/lib/services/deliveriesService";
import FlightPlanList from "@/components/FlightPlanList";

export default async function FlightPlanPage() {
  // Load all deliveries from the database.
  const deliveries = await getAllDeliveries();

  return (
    <main>
      <h1>My Flight Plan</h1>

      {/* Pass all deliveries to the client component. */}
      <FlightPlanList deliveries={deliveries} />
    </main>
  );
}

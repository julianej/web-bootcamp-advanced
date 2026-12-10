import { getAllDeliveries } from "@/lib/services/deliveriesService";
import DeliveryFilter from "./DeliveryFilter";


// page.tsx SERVER component etches Data from the server and passes it to the client component DeliveryFilter

// Create the /deliveries route.
// Add app/deliveries/page.tsx
// that calls getAllDeliveries()
// and renders every request, showing its pickup, destination, and status.
// Confirm that visiting /deliveries shows all four requests.

export default async function DeliveriesPage() {

  // Fetch all deliveries from the database.
  const deliveries = await getAllDeliveries();

  return (
    <main 
    className="min-h-screen px-6 py-10">
      <section className="mx-auto max-w-6xl">

        {/* Page header */}
        <div className="mb-8 delivery-card">

          <p className="eyebrow mb-3 font-sans text-xs font-bold uppercase tracking-[0.12em] accent-foreground">
            Kikis Delivery Service
          </p>

          <h2 className="m-0 font-cherry-bomb text-[clamp(2rem,5vw,2.5rem)] font-normal">
            All Deliveries
          </h2>

          <p className="font-[family-name:var(--font-inter)] text-gray-600">
            Keep track of all your delivery requests.
          </p>

        </div>

        {/* Client Component: filtering and rendering delivery cards */}
        <DeliveryFilter deliveries={deliveries} />

      </section>
    </main>
  );
}
import { getAllDeliveries } from "@/lib/services/deliveriesService";
import DeliveryFilter from "./DeliveryFilter";


// page.tsx SERVER component etches Data from the server and passes it to the client component DeliveryFilter

// Create the /deliveries route.
// Add app/deliveries/page.tsx
// that calls getAllDeliveries()
// and renders every request, showing its pickup, destination, and status.
// Confirm that visiting /deliveries shows all four requests.

export default async function DeliveriesPage() {

  // Wait for the database query to finish.
  // check asyn CRUD operations for deliveries
  const deliveries = await getAllDeliveries();

  return (
    <main className="deliveries-page">
      <section className="deliveries-container">

        <div className="deliveries-header">
          <p className="eyebrow">Kikis Delivery Service</p>
          <h1>All Deliveries</h1>
          <p>Keep track of all your delivery requests.</p>
        </div>


       <DeliveryFilter deliveries={deliveries} />
        {/* // The new client Component DELIVERY FILTER takes care rendering the Cards. 


         {/* // 2. Render every request, showing its pickup, destination, and status. 
        <div className="deliveries-grid">

          {/* {deliveries.map((delivery) => (
            <article className="delivery-list-card" key={delivery.id}>

              <div className="delivery-list-header">
                <h2>Delivery #{delivery.id}</h2>

                <span className={`status status-${delivery.status}`}>
                     {delivery.status}
                </span>

              </div>

              <div className="delivery-list-info">
                <p>
                  <strong>📦 Pickup:</strong>
                  {delivery.pickup}
                </p>

                <p>
                  <strong>🏠 Destination:</strong>
                  {delivery.destination}
                </p>
              </div>

              <Link
                href={`/deliveries/${delivery.id}`}
                className="button"
              >
                View details →
              </Link>

            </article>
          ))} 
        </div>*/}

      </section>
    </main>
  );
}

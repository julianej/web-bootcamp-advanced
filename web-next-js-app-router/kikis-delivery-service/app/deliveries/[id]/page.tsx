
import { getDeliveryById } from "@/lib/services/deliveriesService";
import { notFound } from "next/navigation";
import Link from "next/link";

// Delivery detail with a dynamic route
// Add a dynamic route so each request has its own page at /deliveries/<id>.

// Create an [id] folder inside deliveries with its own page.tsx
// Read the id from params, remembering that params is a Promise and must be awaited
// Find the matching request with getDeliveryById and show its details
// If nothing matches, call notFound() from next/navigation

// Add a link to each request in /deliveries that goes to its detail page
type DeliveryPageProps = {
  params: Promise<{ id: string }>;
};

export default async function DeliveryPage({
  params,
}: DeliveryPageProps) {

  // 1. Get the ID from the URL
  const { id } = await params;

  // 2. Find the matching delivery
  const delivery = await getDeliveryById(id);

  // 3. Handle missing deliveries
  if (!delivery) {
    notFound();
  }

  // 4. Render the delivery details
  return (
    <main className="delivery-page">
      <section className="delivery-card">

        <div className="delivery-header">
          <p className="eyebrow">Delivery details</p>
          <h1>Delivery #{delivery.id}</h1>
          <span className="status-badge">
            {delivery.status}
          </span>
        </div>

        <div className="delivery-info">

          <div className="info-item">
            <span className="info-icon">📦</span>
            <div>
              <h2>Pickup location</h2>
              <p>{delivery.pickup}</p>
            </div>
          </div>

          <div className="info-item">
            <span className="info-icon">🏠</span>
            <div>
              <h2>Destination</h2>
              <p>{delivery.destination}</p>
            </div>
          </div>

        </div>

        <div className="delivery-actions">
          <Link href="/deliveries" className="back-button">
            ← Back to deliveries
          </Link>
        </div>

      </section>
    </main>
  );
}

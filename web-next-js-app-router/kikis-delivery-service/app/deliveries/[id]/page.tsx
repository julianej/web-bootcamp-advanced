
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
        <section className="CardContent delivery-card accent bg-accent">
         <div className="CardHeader delivery-header pt-4 mb-9 text-center text new-delivery-header card">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] accent-foreground eyebrow">Delivery details</p>
          <h2 className="m-0 text-[clamp(2rem,5vw,2.5rem)] font-normal [font-family:var(--font-cherry-bomb),cursive]">Delivery #{delivery.id}</h2>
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

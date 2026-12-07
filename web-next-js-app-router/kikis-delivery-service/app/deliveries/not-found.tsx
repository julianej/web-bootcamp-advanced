
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="error-page">
      <section className="error-container">

        <div className="error-icon">404</div>

        <p className="eyebrow">Kiki Delivery Service</p>

        <h1>Delivery not found!</h1>

        <p className="error-description">
          Oh no! We could not find the delivery you are looking for.
          Maybe it flew away?
        </p>

        <Link href="/deliveries" className="button error-button">
          Back to deliveries →
        </Link>

      </section>
    </main>
  );
}



// Create the / route. Update app/page.tsx into a short welcome screen: 
// a heading, 
// one sentence about the service, 
// and a link to /deliveries. 
// You can optionally highlight the first delivery from getAllDeliveries() 
// as a featured request. A plain <a href="/deliveries"> is fine for now; you will switch to next/link later.


import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Your friendly delivery service</p>

          <h1>Welcome to Deliveries!</h1>

          <p className="hero-description">
            Manage and track your deliveries in one place.
            Let us take care of getting your parcels home safely.
          </p>

          <Link href="/deliveries" className="button">
            View all deliveries
          </Link>
        </div>

        <div className="hero-image">
          <Image
            src="/kiki.png"
            alt="Kiki, the delivery courier"
            width={400}
            height={300}
            priority
          />
        </div>
      </section>
    </main>
  );
}


import NewDeliveryForm from "./NewDeliveryForm";

import Link from "next/link";
import "./style.css";

export default function NewDeliveryPage() {

  return (
    <main
  className="
    min-h-screen
    bg-cover
    bg-center
    bg-no-repeat
    bg-fixed
    px-4 py-10
    sm:px-6 sm:py-20
    new-delivery-page"
    >
      <section className="
        mx-auto
        w-full
        max-w-[640px]
        rounded-2xl
        border border-border
        bg-card/95
        p-7
        shadow-[0_8px_30px_rgba(0,0,0,0.04)]
        backdrop-blur-md
        sm:p-12
        new-delivery-container">

        <div className="mb-9 text-center text new-delivery-header">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] accent-foreground eyebrow">Kikis Delivery Service</p>
          <h2 className="m-0 text-[clamp(2rem,5vw,2.5rem)] font-normal [font-family:var(--font-cherry-bomb),cursive]">New Delivery</h2>
          <p className="text-muted-foreground">
            Create a new delivery request.
          </p>
        </div>

        {/* <form action={createDeliveryAction}> */}
         <NewDeliveryForm />
         
            {/* // Below the form: */}
            <Link href="/deliveries" 
            className="text-sm pt-4 text-gray-600 hover:text-black transition-colors underline underline-offset-4 back-link" 
            >
            ← Back to all deliveries
            </Link>
      </section>
    </main>
  );
}

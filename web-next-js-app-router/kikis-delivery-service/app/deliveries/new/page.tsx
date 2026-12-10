
// import { createDelivery } from "@/lib/services/deliveriesService";
// import { revalidatePath } from "next/cache";
import { addDelivery } from "@/app/actions";

import Link from "next/link";
import "./style.css";

export default function NewDeliveryPage() {

  // Server Action: executes on the server when the form is submitted.
//   async function createDeliveryAction(formData: FormData) {

//     "use server";

//     // 1. Read values from FormData.
//     const pickup = formData.get("pickup");
//     const destination = formData.get("destination");

//     // 2. Validate that both values are strings.
//     if (
//       typeof pickup !== "string" ||
//       typeof destination !== "string"
//     ) {
//       throw new Error("Invalid delivery information.");
//     }

    // 3. Create the new delivery.
//     createDelivery(pickup, destination);

//     // 4. Revalidate the deliveries page.
//     revalidatePath("/deliveries");
//   }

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
      style={{
      backgroundImage: `
        linear-gradient(
          rgba(20, 25, 35, 0.25),
          rgba(20, 25, 35, 0.25)
        ),
        url('/kiki-3.png')
      `,
    }}>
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
         <form action={addDelivery}>

          <div className="flex flex-col gap-2 form-group">
            <label htmlFor="pickup">Pickup location</label>
           <input
              id="pickup"
              name="pickup"
              type="text"
              placeholder="Enter pickup location"
              className="
                w-full
                rounded-lg
                border border-input
                bg-background
                px-4 py-3.5
                text-[0.95rem]
                text-foreground
                outline-none
                transition
                placeholder:text-muted-foreground/60
                hover:border-muted-foreground
                focus:border-ring
                focus:ring-[3px]
                focus:ring-ring/15
              "
            />
          </div>

          <div className="flex flex-col gap-2 form-group">
            <label htmlFor="destination">Destination</label>
            <input
             required
              id="destination"
              name="destination"
              type="text"
              placeholder="Enter destination"
              className="
                w-full
                rounded-lg
                border border-input
                bg-background
                px-4 py-3.5
                text-[0.95rem]
                text-foreground
                outline-none
                transition
                placeholder:text-muted-foreground/60
                hover:border-muted-foreground
                focus:border-ring
                focus:ring-[3px]
                focus:ring-ring/15
              "
            />
          </div>

           <button
            type="submit"
            className="
              mb-4
              w-full
              rounded-lg
              bg-primary
              px-5 py-4
              font-semibold
              text-primary-foreground
              transition
              hover:brightness-95
              active:translate-y-0
              hover:-translate-y-px
              bg-brand
            "
          >
            Create Delivery
          </button>

        </form>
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

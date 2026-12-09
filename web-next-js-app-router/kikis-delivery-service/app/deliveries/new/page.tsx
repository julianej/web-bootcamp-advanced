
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
    <main className="new-delivery-page">
      <section className="new-delivery-container">

        <div className="new-delivery-header">
          <p className="eyebrow">Kikis Delivery Service</p>
          <h1>New Delivery</h1>
          <p>Create a new delivery request.</p>
        </div>

        {/* <form action={createDeliveryAction}> */}
         <form action={addDelivery}>

          <div className="form-group">
            <label htmlFor="pickup">Pickup location</label>
            <input
              type="text"
              id="pickup"
              name="pickup"
              placeholder="Enter pickup location"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="destination">Destination</label>
            <input
              type="text"
              id="destination"
              name="destination"
              placeholder="Enter destination"
              required
            />
          </div>

          <button type="submit" className="button">
            Create Delivery
          </button>

        </form>
            {/* // Below the form: */}
            <Link href="/deliveries" className="back-link">
            ← Back to all deliveries
            </Link>
      </section>
    </main>
  );
}

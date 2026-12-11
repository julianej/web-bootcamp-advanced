
"use server";

// Key Next.js concept: A dedicated actions.ts file 
// centralizes server-side mutations. Your page becomes responsible for rendering,
//  while your Server Action handles the form submission and business operation.

import { createDelivery } from "@/lib/services/deliveriesService";
import { revalidatePath } from "next/cache";

type DeliveryInput = {
  pickup: unknown;
  destination: unknown;
};

export async function addDelivery({
  pickup,
  destination,
}: DeliveryInput) {

  // 1. Read values from FormData.
  // const pickup = formData.get("pickup");
  // const destination = formData.get("destination");

  // 2. Validate Server Side, that both values are strings. 
  if (
    typeof pickup !== "string" ||
    typeof destination !== "string"
  ) {
    throw new Error("Invalid delivery information.");
  }

  // Reject empty or whitespace-only values.
  const cleanPickup = pickup.trim();
  const cleanDestination = destination.trim();

  // 3. Create the new delivery.
  await createDelivery(cleanPickup, cleanDestination);

  // 4. Revalidate the deliveries page.
  revalidatePath("/deliveries");
}

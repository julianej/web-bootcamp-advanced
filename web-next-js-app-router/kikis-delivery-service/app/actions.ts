
"use server";

// Key Next.js concept: A dedicated actions.ts file 
// centralizes server-side mutations. Your page becomes responsible for rendering,
//  while your Server Action handles the form submission and business operation.

import { createDelivery } from "@/lib/services/deliveriesService";
import { revalidatePath } from "next/cache";

export async function addDelivery(formData: FormData) {
  // 1. Read values from FormData.
  const pickup = formData.get("pickup");
  const destination = formData.get("destination");

  // 2. Validate that both values are strings.
  if (
    typeof pickup !== "string" ||
    typeof destination !== "string"
  ) {
    throw new Error("Invalid delivery information.");
  }

  // 3. Create the new delivery.
  createDelivery(pickup, destination);

  // 4. Revalidate the deliveries page.
  revalidatePath("/deliveries");
}

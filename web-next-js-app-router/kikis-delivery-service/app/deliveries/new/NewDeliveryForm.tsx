
"use client";

import Link from "next/link";
import "./style.css";
import { useForm, FormProvider } from "react-hook-form";
import { addDelivery } from "@/app/actions";
import AddressField from "./AddressField";

export type DeliveryFormValues = {
  pickup: string;
  destination: string;
};

export default function NewDeliveryForm() {
  const methods = useForm<DeliveryFormValues>();

  const { handleSubmit, reset } = methods;

  // Submit validated form data.
  const onSubmit = async (data: DeliveryFormValues) => {
    try {
      await addDelivery(data);

      // Clear inputs after successful submission.
      reset();
      
    } catch (error) {
      console.error("Could not create delivery:", error);
    }
  };

  return (
    <main className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed px-4 py-10 sm:px-6 sm:py-20 new-delivery-page">

      <section className="mx-auto w-full max-w-[640px] rounded-2xl border border-border bg-card/95 p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] backdrop-blur-md sm:p-12 new-delivery-container">

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>

            {/* Pickup location */}
            <AddressField
              name="pickup"
              label="Pickup location"
            />

            {/* Destination location */}
            <AddressField
              name="destination"
              label="Destination location"
            />

            {/* Submit */}
            <button
              type="submit"
              className="mb-4 w-full rounded-lg bg-primary px-5 py-4 font-semibold text-primary-foreground transition hover:brightness-95 hover:-translate-y-px active:translate-y-0 bg-brand"
            >
              Create Delivery
            </button>

          </form>
        </FormProvider>

        {/* Back link */}
        <Link
          href="/deliveries"
          className="text-sm pt-4 text-gray-600 hover:text-black transition-colors underline underline-offset-4 back-link"
        >
          ← Back to all deliveries
        </Link>

      </section>
    </main>
  );
}

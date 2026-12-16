
"use client";

import { useForm } from "react-hook-form";
import {
  createAuction,
  type CreateAuctionInput,
} from "@/app/actions/new";

export default function NewAuctionForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateAuctionInput>({
    mode: "onBlur",
  });

  async function onSubmit(data: CreateAuctionInput) {
    const result = await createAuction(data);

    if (result?.error) {
      setError("root.server", {
        type: "server",
        message: result.error,
      });
    }
  }

  const fieldClass =
    "mt-2 w-full rounded-md border border-neutral-300 px-4 py-3 outline-none transition focus:border-black";

  const errorClass = "mt-1 text-sm text-red-600";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

      {/* Title */}
      <div>
        <label htmlFor="title" className="font-medium">
          Item title
        </label>

        <input
          id="title"
          type="text"
          placeholder="e.g. Nintendo 64, Charcoal Grey"
          maxLength={120}
          className={fieldClass}
          {...register("title", {
            required: "Please enter an item title.",
            maxLength: {
              value: 120,
              message: "Title cannot exceed 120 characters.",
            },
            validate: (value) =>
              value.trim().length > 0 || "Title cannot be empty.",
          })}
        />

        {errors.title && (
          <p className={errorClass}>{errors.title.message}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="font-medium">
          Description
        </label>

        <textarea
          id="description"
          rows={5}
          maxLength={2000}
          placeholder="Describe the item's condition, details and history..."
          className={fieldClass}
          {...register("description", {
            required: "Please enter a description.",
            maxLength: {
              value: 2000,
              message: "Description cannot exceed 2000 characters.",
            },
            validate: (value) =>
              value.trim().length > 0 ||
              "Description cannot be empty.",
          })}
        />

        {errors.description && (
          <p className={errorClass}>
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Starting price */}
      <div>
        <label htmlFor="startingPrice" className="font-medium">
          Starting price (€)
        </label>

        <input
          id="startingPrice"
          type="text"
          inputMode="decimal"
          placeholder="80.50"
          className={fieldClass}
          {...register("startingPrice", {
            required: "Please enter a starting price.",
            pattern: {
              value: /^\d+(?:[.,]\d{1,2})?$/,
              message: "Enter a valid price with up to 2 decimal places.",
            },
            validate: (value) => {
              const cents = Math.round(
                Number(value.replace(",", ".")) * 100
              );

              return (
                (Number.isSafeInteger(cents) && cents > 0) ||
                "Starting price must be greater than zero."
              );
            },
          })}
        />

        {errors.startingPrice && (
          <p className={errorClass}>
            {errors.startingPrice.message}
          </p>
        )}
      </div>

      {/* Auction end */}
      <div>
        <label htmlFor="endsAt" className="font-medium">
          Auction end (optional)
        </label>

        <input
          id="endsAt"
          type="datetime-local"
          className={fieldClass}
          {...register("endsAt", {
            validate: (value) => {
              if (!value) return true;

              const date = new Date(value);

              return (
                (!Number.isNaN(date.getTime()) &&
                  date.getTime() > Date.now()) ||
                "Auction end must be in the future."
              );
            },
          })}
        />

        <p className="mt-2 text-sm text-neutral-500">
          Leave empty to run the auction for three days.
        </p>

        {errors.endsAt && (
          <p className={errorClass}>{errors.endsAt.message}</p>
        )}
      </div>

      {/* Backend error */}
      {errors.root?.server && (
        <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">
          {errors.root.server.message}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-md bg-black px-6 py-3 font-medium text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Creating auction..." : "Create Auction"}
      </button>

    </form>
  );
}

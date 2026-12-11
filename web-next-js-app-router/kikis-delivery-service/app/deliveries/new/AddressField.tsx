
"use client";

import { useFormContext } from "react-hook-form";
import { DeliveryFormValues } from "./NewDeliveryForm";
import { Input } from "@base-ui/react/input";

type AddressFieldProps = {
  name: keyof DeliveryFormValues;
  label: string;
};

export default function AddressField({
  name,
  label,
}: AddressFieldProps) {

  // Access the parent form through context.
  const {
    register,
    formState: { errors },
  } = useFormContext<DeliveryFormValues>();

  const errorMessage = errors[name]?.message;

  return (
    <div className="flex flex-col gap-2">

       {/* Label */}
      <label htmlFor={name}>
        {label}
      </label>

      {/* Input with validation */}
      <Input
        className="w-full rounded-lg border px-4 py-3"
        id={name}
        type="text"
        placeholder={`Enter ${label.toLowerCase()}`}
        {...register(name, {
          required: `${label} is required`,
          minLength: {
            value: 2,
            message: `${label} must contain at least 2 characters`,
          },
        })}
      />

        {/* Validation error */}
            {errorMessage && (
            <p className="text-sm text-red-600">
                {errorMessage}
            </p>
            )}
    </div>
  );
}

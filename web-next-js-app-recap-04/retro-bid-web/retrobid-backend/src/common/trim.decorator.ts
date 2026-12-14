import { Transform } from "class-transformer";

/** Removes spaces around a string before the validation runs, so "   " counts as empty. */
export const Trim = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === "string" ? value.trim() : value,
  );

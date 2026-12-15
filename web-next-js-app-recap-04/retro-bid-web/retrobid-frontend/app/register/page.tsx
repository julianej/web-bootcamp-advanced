
"use client";

import { useActionState } from "react";
import { register } from "@/app/actions/auth";

const initialState = {
  error: "",
};

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(
    register,
    initialState,
  );

  return (
    <main className="mx-auto flex min-h-[80vh] max-w-md items-center justify-center px-6 py-12">
      <section className="w-full">
        <h1 className="mb-2 text-3xl font-bold">
          Create an account
        </h1>

        <p className="mb-8 text-sm text-neutral-500">
          Join RetroBid and start bidding on retro items.
        </p>

        <form action={formAction} className="space-y-5">

          {/* Username */}
          <div>
            <label
              htmlFor="username"
              className="mb-2 block text-sm font-medium"
            >
              Username
            </label>

            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              required
              disabled={isPending}
              className="w-full rounded-lg border border-neutral-300 px-4 py-3 outline-none focus:border-black"
              placeholder="Choose a username"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium"
            >
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={15}
              required
              disabled={isPending}
              className="w-full rounded-lg border border-neutral-300 px-4 py-3 outline-none focus:border-black"
              placeholder="At least 15 characters"
            />

            <p className="mt-2 text-xs text-neutral-500">
              Your password must contain at least 15 characters.
            </p>
          </div>

          {/* Error message */}
          {state.error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {state.error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-lg bg-black px-4 py-3 font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Creating account..." : "Sign up"}
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-neutral-600">
          Already have an account?{" "}
          <a
            href="/login"
            className="font-medium text-black underline"
          >
            Sign in
          </a>
        </p>
      </section>
    </main>
  );
}

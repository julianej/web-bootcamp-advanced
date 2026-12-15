
"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login } from "@/app/actions/auth";

const initialState = {
  error: "",
};

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(
    login,
    initialState,
  );

  return (
    <main className="mx-auto flex min-h-[80vh] max-w-md items-center justify-center px-6 py-12">
      <section className="w-full">
        <h1 className="mb-2 text-3xl font-bold">
          Welcome back
        </h1>

        <p className="mb-8 text-sm text-neutral-500">
          Sign in to your RetroBid account.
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
              placeholder="Your username"
              className="w-full rounded-lg border border-neutral-300 px-4 py-3 outline-none focus:border-black"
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
              autoComplete="current-password"
              required
              disabled={isPending}
              placeholder="Your password"
              className="w-full rounded-lg border border-neutral-300 px-4 py-3 outline-none focus:border-black"
            />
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
            {isPending ? "Signing in..." : "Sign In"}
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-neutral-600">
          Dont have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-black underline"
          >
            Sign up
          </Link>
        </p>
      </section>
    </main>
  );
}


"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-neutral-50 px-6 py-12 text-center">
      <div className="flex max-w-md flex-col items-center gap-4">

        {/* Error icon */}
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
          <span className="text-2xl font-semibold">!</span>
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
          Something went wrong
        </h1>

        <p className="text-sm leading-relaxed text-neutral-500">
          Unable to load auction details. Please try again.
        </p>

        <button
          onClick={reset}
          className="mt-2 rounded-lg bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
        >
          Try again
        </button>

      </div>
    </main>
  );
}

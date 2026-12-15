
export default function Loading() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-neutral-50 px-6 py-12 text-center">
      <div className="flex max-w-md flex-col items-center gap-4">

        {/* Animated spinner */}
        <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-neutral-200 border-t-neutral-900" />

        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
          Loading auction...
        </h1>

        <p className="text-sm leading-relaxed text-neutral-500">
          Please wait while we retrieve the auction details.
        </p>

      </div>
    </main>
  );
}

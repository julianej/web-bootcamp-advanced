"use client";

type ErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function Error({ error, retry }: ErrorProps) {
  const errorMessage =
    error instanceof globalThis.Error
      ? error.message
      : "An unexpected error occurred.";

  return (
    <main>
      <h1>Something went wrong!</h1>

      <p>We could not load the deliveries.</p>

      <p>{errorMessage}</p>

      <button type="button" onClick={retry}>
        Try again
      </button>
    </main>
  );
}
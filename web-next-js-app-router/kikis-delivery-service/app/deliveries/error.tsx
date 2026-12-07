
"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {

  const errorMessage =
    error instanceof globalThis.Error
      ? error.message
      : "An unexpected error occurred.";

// <main> = semantic HTML landmark.
// <section> = semantic grouping of related content.
// <>...</> = React Fragment, groups JSX without creating an HTML element. */}

  return (
    <main className="error-page">
      <section className="error-container">

        <div className="error-icon">!</div>

        <p className="eyebrow">Kiks Delivery Service</p>

        <h1>Oops! Something went wrong.</h1>

        <p className="error-description">
          We could not load your deliveries. Do not worry,
          lets try that again.
        </p>

        <div className="error-message">
          <strong>Error details</strong>
          <p>{errorMessage}</p>
        </div>

        <button
          type="button"
          className="button error-button"
          onClick={reset}
        >
          Try again →
        </button>

      </section>
    </main>
  );
}

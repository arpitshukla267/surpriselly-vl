"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white"
      >
        Try again
      </button>
    </main>
  );
}
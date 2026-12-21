"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <section className="rounded-xl border border-red-300 p-6">
      <h2 className="text-lg font-semibold text-red-700">Algo se rompió</h2>
      <p className="mt-2 text-sm text-ink-soft">{error.message}</p>
      <button
        onClick={reset}
        className="mt-4 rounded-lg border border-line px-4 py-2 text-sm"
      >
        Reintentar
      </button>
    </section>
  );
}
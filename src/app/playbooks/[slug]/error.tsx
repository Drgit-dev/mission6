"use client";

export default function PlaybookError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="rounded-xl border border-red-300 p-6">
      <h2 className="font-semibold text-red-700">No se pudo cargar el playbook</h2>
      <p className="mt-1 text-sm text-ink-soft">{error.message}</p>
      <button onClick={reset} className="mt-4 rounded-lg border border-line px-4 py-2 text-sm">
        Reintentar
      </button>
    </div>
  );
}
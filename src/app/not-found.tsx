import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-3 text-ink-soft">Ese playbook no existe (o lo renombraron).</p>
      <Link href="/" className="mt-6 inline-block rounded-lg border border-line px-4 py-2 text-sm">
        Volver al inicio
      </Link>
    </section>
  );
}
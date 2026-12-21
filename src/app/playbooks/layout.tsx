import Link from "next/link";

export default function PlaybooksLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-6 rounded-lg border border-line bg-surface-muted px-4 py-3 text-sm text-ink-soft">
        Estás en la sección <strong>Playbooks</strong> ·{" "}
        <Link href="/playbooks" className="underline">
          Ver todos
        </Link>
      </div>
      {children}
    </div>
  );
}
import Link from "next/link";
import type { Playbook } from "@/lib/schema";

export function PlaybookCard({ playbook }: { playbook: Playbook }) {
  return (
    <Link
      href={`/playbooks/${playbook.slug}`}
      className="block rounded-xl border border-line p-5 transition hover:border-ink-400"
    >
      <span className="text-xs uppercase tracking-wider text-ink-soft">
        {playbook.category}
      </span>
      <h2 className="mt-1 text-lg font-semibold">{playbook.title}</h2>
      <p className="mt-2 text-sm text-ink-soft">{playbook.summary}</p>
      <p className="mt-3 text-xs text-ink-soft">
        {playbook.author} · {new Date(playbook.createdAt).toLocaleDateString("es-ES")}
      </p>
    </Link>
  );
}
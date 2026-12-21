import { notFound } from "next/navigation";
import { getPlaybookBySlug } from "@/lib/db";

type Params = { slug: string };

export default async function PlaybookPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const playbook = await Promise.resolve(getPlaybookBySlug(slug));

  if (!playbook) {
    notFound();
  }

  return (
    <article>
      <span className="text-xs uppercase tracking-wider text-ink-soft">
        {playbook.category}
      </span>
      <h1 className="mt-2 text-3xl font-bold">{playbook.title}</h1>
      <p className="mt-4 text-ink-soft">{playbook.summary}</p>
      <hr className="my-6 border-line" />
      <div className="whitespace-pre-line text-ink">{playbook.body}</div>
      <p className="mt-8 text-xs text-ink-soft">
        Escrito por {playbook.author} ·{" "}
        {new Date(playbook.createdAt).toLocaleDateString("es-ES")}
      </p>
    </article>
  );
}
import { getAllPlaybooks } from "@/lib/db";
import { PlaybookCard } from "@/components/PlaybookCard";
import { NewPlaybookForm } from "@/components/NewPlaybookForm";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const playbooks = await Promise.resolve(getAllPlaybooks());

  return (
    <section>
      <h1 className="text-3xl font-bold">Playbooks internos</h1>
      <p className="mt-2 text-ink-soft">
        Documentos vivos del equipo. {playbooks.length} publicados.
      </p>

      {playbooks.length === 0 ? (
        <p className="mt-6 text-ink-soft">Todavía no hay playbooks. Crea el primero abajo.</p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {playbooks.map((pb) => (
            <li key={pb.slug}>
              <PlaybookCard playbook={pb} />
            </li>
          ))}
        </ul>
      )}

      <NewPlaybookForm />
    </section>
  );
}
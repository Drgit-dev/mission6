import { getAllPlaybooks } from "@/lib/db";
import { PlaybookCard } from "@/components/PlaybookCard";

export default async function PlaybooksIndexPage() {
  const playbooks = await Promise.resolve(getAllPlaybooks());
  return (
    <section>
      <h1 className="text-2xl font-bold">Todos los playbooks</h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {playbooks.map((pb) => (
          <li key={pb.slug}>
            <PlaybookCard playbook={pb} />
          </li>
        ))}
      </ul>
    </section>
  );
}
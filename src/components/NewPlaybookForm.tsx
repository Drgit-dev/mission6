"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES, playbookInputSchema, type PlaybookInput } from "@/lib/schema";

const empty: PlaybookInput = {
  title: "",
  summary: "",
  body: "",
  category: "producto",
  author: "",
};

export function NewPlaybookForm() {
  const router = useRouter();
  const [values, setValues] = useState<PlaybookInput>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [isPending, startTransition] = useTransition();

  function set<K extends keyof PlaybookInput>(key: K, value: PlaybookInput[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    setOk(false);

    const parsed = playbookInputSchema.safeParse(values);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        errs[String(issue.path[0])] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});

    const res = await fetch("/api/playbooks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });

    if (!res.ok) {
      const payload = await res.json().catch(() => ({}));
      setServerError(payload.error ?? "Error inesperado");
      return;
    }

    setOk(true);
    setValues(empty);
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 space-y-4 rounded-xl border border-line p-6">
      <h2 className="text-xl font-semibold">Nuevo playbook</h2>

      <div>
        <input
          placeholder="Título"
          value={values.title}
          onChange={(e) => set("title", e.target.value)}
          className="w-full rounded-lg border border-line px-3 py-2"
        />
        {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
      </div>

      <div>
        <input
          placeholder="Resumen"
          value={values.summary}
          onChange={(e) => set("summary", e.target.value)}
          className="w-full rounded-lg border border-line px-3 py-2"
        />
        {errors.summary && <p className="mt-1 text-xs text-red-600">{errors.summary}</p>}
      </div>

      <div>
        <textarea
          placeholder="Contenido (mín. 40 caracteres)"
          rows={5}
          value={values.body}
          onChange={(e) => set("body", e.target.value)}
          className="w-full rounded-lg border border-line px-3 py-2"
        />
        {errors.body && <p className="mt-1 text-xs text-red-600">{errors.body}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <select
            value={values.category}
            onChange={(e) => set("category", e.target.value as PlaybookInput["category"])}
            className="w-full rounded-lg border border-line px-3 py-2"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <input
            placeholder="Autor"
            value={values.author}
            onChange={(e) => set("author", e.target.value)}
            className="w-full rounded-lg border border-line px-3 py-2"
          />
          {errors.author && <p className="mt-1 text-xs text-red-600">{errors.author}</p>}
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
      >
        {isPending ? "Publicando…" : "Publicar"}
      </button>

      {serverError && (
        <p role="alert" className="text-sm text-red-600">
          {serverError}
        </p>
      )}
      {ok && (
        <p role="status" className="text-sm text-green-700">
          Publicado y añadido arriba.
        </p>
      )}
    </form>
  );
}
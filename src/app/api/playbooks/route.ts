import { NextResponse } from "next/server";
import { getAllPlaybooks, createPlaybook } from "@/lib/db";
import { playbookInputSchema, playbookSchema, buildSlugFromTitle } from "@/lib/schema";

export async function GET() {
  try {
    const playbooks = getAllPlaybooks();
    return NextResponse.json({ data: playbooks }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "No se pudieron cargar los playbooks" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const parsed = playbookInputSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos inválidos", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const slug = buildSlugFromTitle(parsed.data.title);
  const playbook = {
    ...parsed.data,
    slug,
    createdAt: new Date().toISOString(),
  };

  const valid = playbookSchema.safeParse(playbook);
  if (!valid.success) {
    return NextResponse.json(
      { error: "El slug generado no es válido", issues: valid.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const created = createPlaybook(valid.data);
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (e) {
    if (e instanceof Error && e.message === "SLUG_TAKEN") {
      return NextResponse.json(
        { error: "Ya existe un playbook con ese slug" },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
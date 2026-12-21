import type { Playbook } from "./schema";

const seed: Playbook[] = [
  {
    slug: "onboarding-en-una-semana",
    title: "Onboarding en una semana",
    summary: "Cómo llevamos a un cliente nuevo de la firma al primer valor en 7 días.",
    body: "El onboarding exprés de Nébula combina una sesión de kickoff de 45 minutos, un checklist compartido y un canal de Slack dedicado. La clave no es la velocidad, sino eliminar decisiones: el cliente no elige plantillas, elige entre tres rutas ya probadas con datos reales de los últimos 40 despliegues.",
    category: "operaciones",
    author: "Lucía Ferrer",
    createdAt: "2025-11-02T09:30:00.000Z",
  },
  {
    slug: "feature-flags-sin-miedo",
    title: "Feature flags sin miedo",
    summary: "Reglas para que un flag no se convierta en deuda técnica eterna.",
    body: "Cada flag nace con fecha de caducidad. Si a los 30 días no se ha eliminado, entra en la revisión semanal de deuda. Los flags anidados están prohibidos: si necesitas dos condiciones, es que estás describiendo una regla de negocio, no un flag.",
    category: "ingenieria",
    author: "Marcos Ruiz",
    createdAt: "2025-11-10T12:00:00.000Z",
  },
  {
    slug: "critica-de-diseno-en-20-minutos",
    title: "Crítica de diseño en 20 minutos",
    summary: "Formato fijo para revisiones de diseño que no terminan en discusión.",
    body: "Primero 5 minutos de contexto silencioso leyendo la propuesta. Después 10 minutos de preguntas de aclaración, sin opiniones. Y por último 5 minutos de feedback accionable. Si una opinión no se puede convertir en una acción concreta en menos de una frase, no se dice.",
    category: "diseno",
    author: "Ana Belmonte",
    createdAt: "2025-11-18T16:15:00.000Z",
  },
];

let store: Playbook[] = [...seed];

export function getAllPlaybooks(): Playbook[] {
  return [...store].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getPlaybookBySlug(slug: string): Playbook | undefined {
  return store.find((p) => p.slug === slug);
}

export function createPlaybook(pb: Playbook): Playbook {
  if (store.some((p) => p.slug === pb.slug)) {
    throw new Error("SLUG_TAKEN");
  }
  store = [pb, ...store];
  return pb;
}

export function __resetStore() {
  store = [...seed];
}
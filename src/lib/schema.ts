import { z } from "zod";
import { slugify, isValidSlug } from "./slug";

export const CATEGORIES = ["producto", "ingenieria", "diseno", "operaciones"] as const;
export type Category = (typeof CATEGORIES)[number];

export const playbookInputSchema = z.object({
  title: z.string().trim().min(3, "Título demasiado corto").max(80, "Máximo 80 caracteres"),
  summary: z.string().trim().min(10, "Resume el playbook en al menos 10 caracteres").max(200),
  body: z.string().trim().min(40, "El contenido debe tener al menos 40 caracteres"),
  category: z.enum(CATEGORIES),
  author: z.string().trim().min(2, "Autor inválido").max(60),
});

export type PlaybookInput = z.infer<typeof playbookInputSchema>;

const isoDate = z.string().refine(
  (val) =>
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/.test(val) &&
    !Number.isNaN(Date.parse(val)),
  "Fecha inválida"
);

export const playbookSchema = playbookInputSchema.extend({
  slug: z.string().refine(isValidSlug, "Slug inválido"),
  createdAt: isoDate,
});

export type Playbook = z.infer<typeof playbookSchema>;

export function buildSlugFromTitle(title: string): string {
  return slugify(title);
}
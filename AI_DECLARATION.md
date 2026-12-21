
---

# 2. `AI_DECLARATION.md` (raíz de `nebula-notes`)

```markdown
# Declaración de Uso de Inteligencia Artificial — M6 · Boss Final: Next.js

Declaro el uso de un asistente de IA (Claude / ChatGPT) como consultor técnico durante el desarrollo de este proyecto. Todo el código sugerido fue revisado, comprendido y adaptado. No se ha usado un agente de código autónomo (Claude Code, Cursor, etc.) en modo "escribe y ejecuta"; las decisiones de arquitectura y el código final son propios.

## Registro de consultas específicas

1. **Next.js 16 · App Router y params**
   - *"En Next.js 16, ¿por qué `params` en `page.tsx` es una `Promise` y hay que hacer `await params`?"*
   - *"¿Dónde coloco `error.tsx`, `loading.tsx` y `not-found.tsx` para que cubran `/` y `/playbooks/[slug]` sin duplicar lógica?"*
   - *"¿Cómo evito que el listado se quede cacheado tras un `POST` desde un Route Handler? ¿Sirve `export const dynamic = 'force-dynamic'` o mejor `router.refresh()` desde el cliente?"*

2. **Frontera Servidor / Cliente**
   - *"¿Qué componentes pueden ser Server Components sin perder interactividad? ¿Solo `NewPlaybookForm` necesita `'use client'`?"*
   - *"¿Cómo llamo a un Route Handler desde un Client Component y fuerzo que se refresquen los Server Components de la ruta actual?"*

3. **Route Handler y códigos de estado**
   - *"¿Qué códigos HTTP usar para: JSON malformado, validación Zod fallida, conflicto de slug y error interno?"*
   - *"¿Cómo devuelvo los `issues` de Zod en el JSON de error para que el cliente los pueda mapear por campo?"*
   - *"¿Cómo compruebo si el error lanzado desde mi almacén es `SLUG_TAKEN` sin usar clases de error personalizadas?"*

4. **Validación con Zod**
   - *"¿Cómo validar una fecha ISO 8601 en Zod para que funcione tanto en Zod 3 como en Zod 4?"*
   - *"¿Cómo reutilizar el esquema de entrada del formulario en el servidor sin duplicar definiciones?"*
   - *"¿Cómo obtener los mensajes de error de `safeParse` por campo (`path` + `message`)?"*

5. **Tests con Vitest + RTL**
   - *"¿Cómo testear un Client Component que usa `useRouter` de `next/navigation` sin levantar un servidor Next?"*
   - *"¿Cómo mockear `fetch` para probar el estado de éxito y el estado de error del formulario sin acoplarme a la implementación?"*
   - *"¿Cómo verificar que el formulario no llama a `fetch` cuando la validación falla en cliente?"*
   - *"¿Cómo configurar Vitest con `jsdom`, `@testing-library/jest-dom` y el alias `@/` igual que en `tsconfig.json`?"*

6. **Depuración de entorno**
   - *"`npm install` falla con `ERESOLVE` al instalar Vitest porque `@types/node@20` choca con el peer `^22` de Vitest 5. ¿Cómo lo resuelvo sin romper Next 16?"*
   - *"TypeScript me avisa de que `"baseUrl"` está deprecado en mi `tsconfig.json`. ¿Cómo configuro el alias `@/*` sin usarlo?"*
   - *"¿Por qué el alias `@/lib/db` no me encuentra los módulos después de mover el proyecto a `src/`?"*

## Aportación personal
- Elección del dominio ("Nébula Notes") y continuidad con el M5.
- Diseño de los datos semilla (`db.ts`) y del esquema de categorías.
- Decisión de usar un almacén en memoria para centrar el ejercicio en App Router y Route Handlers.
- Trazado de la frontera servidor/cliente: solo el formulario es Client Component.
- Redacción de la copy de la home, del layout anidado y de los estados 404/error.
- Revisión de los tests para que comprueben comportamiento (validación, fetch, error de servidor) y no detalles de implementación.
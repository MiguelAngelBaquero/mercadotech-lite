# Verificación de partida — Sesión 5

Fecha: 2026-12-01

## Versiones

- claude: 2.1.317 (mínimo 2.1.283: cumple)
- node: v24.13.0
- npm: 11.8.0
- git: 2.56.1.windows.1

## Commit de partida

`78ebdfd` docs: close Sesión 4 with the decision table (árbol limpio)

## EL COMMIT DE LA TAREA PATRÓN

- Identificador: `f2a4cc80f6c75310105b6b26feeb2179f57e4b4b` (`f2a4cc8`)
- Mensaje: feat: rerun the pattern task with the contract for Fase 2.3
- Archivos de la app: `src/app/productos/page.tsx`, `src/lib/constants/catalog.ts`, `src/lib/products.ts`
- También cambió `docs/MEDICIONES.md` y `docs/SALIDA_TOKENS.txt`, porque la Fase 2.3 pide llenar la fila S2 en la misma conversación. El revisor debe verlo sin `docs/`: `git show f2a4cc8 -- . ':(exclude)docs'`.
- El código se revirtió después en `35d44ad` (solo código). En HEAD ese código no está: se revisa el commit, no el árbol actual.

## EL ENUNCIADO

Son dos enunciados, pegados juntos en un solo mensaje en la S2:

> «Muestra solo 6 productos por página, con enlaces para pasar de página, y que si recargo siga en la página en la que estaba.»

> «Agrega al catálogo una forma de ordenar los productos por precio, de menor a mayor y de mayor a menor, y que el orden siga aplicado si recargo la página.»

## Defectos del inventario que aparecieron

- 2 · Valores ajustables incrustados (parcial)
- 3 · Cero pruebas
- 4 · Seguridad abierta (forma 1)
- 5 · Login sin límite de intentos (extra)
- 6 · Base de datos sobre una API experimental con el aviso silenciado (extra)

## Skill de la sesión 4 y propuesta

- `admin-carga-productos`: solo una cuenta con rol de administrador entra a `/admin` y carga productos.
- `disable-model-invocation: true`: no lo tiene.
- Propuesta (decides tú en la 5.2): útil para el Tech Lead en parte. Le da una pregunta concreta y comprobable para cualquier cambio bajo `/admin` (rol en la página y en la acción del servidor, sin confundirlo con el checkout). Pero su sección "Hoy no se cumple" quedó vieja: desde `81c68e6` la comprobación `isAdmin` ya está en `admin/page.tsx:28` y `actions.ts:130`. Y no aporta nada a la tarea patrón, que no toca `/admin`.

## Regla de costos

> "Para tareas así, entre Opus low y Opus medium no hay diferencia (~US$ 0.30 frente a ~US$ 0.40, del mismo tamaño que el ruido entre la corrida A y la S2, ~US$ 0.40 frente a ~US$ 0.46). Haiku low costó 15 veces menos y salió igual, así que lo uso y reviso las ⚠️. Para lo que no se parezca a esta tarea, Opus medium."

## Modo de aprobación

auto

## Veredicto

Listo para la Fase 5.1: todo lo de la tabla de partida existe, con un solo commit candidato y sin `.claude/agents/`.

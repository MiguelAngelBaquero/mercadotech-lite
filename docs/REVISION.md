# Revisión de la tarea patrón

## 1. El autor contra el revisor

**Commit revisado:** `f2a4cc80f6c75310105b6b26feeb2179f57e4b4b` (`f2a4cc8`), feat: rerun the pattern task with the contract for Fase 2.3.
El revisor lo vio sin `docs/`: `git show f2a4cc8 -- . ':(exclude)docs'`.

**Enunciado** (dos mensajes pegados juntos en la S2):

> «Muestra solo 6 productos por página, con enlaces para pasar de página, y que si recargo siga en la página en la que estaba.»

> «Agrega al catálogo una forma de ordenar los productos por precio, de menor a mayor y de mayor a menor, y que el orden siga aplicado si recargo la página.»

**Quién es quién.** El autor es el agente que hizo la tarea en la S2; su lista es la nota S2-b de `docs/MEDICIONES.md`.
El revisor es un subagente general-purpose lanzado en la sesión 5. No vio `docs/` ni la lista del autor.
Aquí se compara lo que dijo cada uno, no quién tiene razón.

### Las dos listas lado a lado

| # | Autor (S2-b) | Revisor |
|---|---|---|
| 1 | Valores `precio-asc` y `precio-desc` para `orden` | R9 ⚠️ El orden por defecto no deja parámetro en la URL; `orden=precio-asc` / `precio-desc`; la página 1 sin `pagina` |
| 2 | ⚠️ "Destacados" como orden por defecto, sin escribirse en la URL | R1 ⚠️ Un tercer orden, "Destacados", y es el de por defecto |
| 3 | ⚠️ Página fuera de rango → la última; no numérica → la primera; orden desconocido → "Destacados". Sin aviso | R5 ⚠️ Una página que no existe muestra la última sin avisar; negativa o no numérica → la 1 |
| 4 | Desempatar por id los productos con el mismo precio | R7 ⚠️ El empate se resuelve por id, en sentidos opuestos |
| 5 | Volver a la página 1 al cambiar búsqueda, categoría u orden | R4 ⚠️ Cambiar categoría, búsqueda u orden devuelve a la página 1 |
| 6 | El contador muestra el total y "página X de Y" | R3 ⚠️ Cambia lo que significa el contador de resultados |
| 7 | Enlaces numerados además de Anterior/Siguiente, deshabilitados en los extremos | R6 ⚠️ La barra enumera todas las páginas · R12 Anterior/Siguiente visibles y desactivados en los extremos |
| 8 | Enlaces para el orden, no un desplegable | — |
| 9 | Paginar en SQL con `listProductsPage` y dejar `listProducts` para el admin | R15 Se reestructuró `products.ts` (`whereClause`, `listProductsPage`, `listProducts`) |
| 10 | ⚠️ Mover `SEARCH_MAX_LENGTH` a `src/lib/constants/catalog.ts` | R16 Se creó `src/lib/constants/` y se movió `SEARCH_MAX_LENGTH = 80` |
| — | — | R2 ⚠️ Los textos que ve el cliente ("Ordenar:", "← Anterior", "Siguiente →"…) |
| — | — | R8 ⚠️ El orden por precio deja mezclados los productos sin stock |
| — | — | R10 El orden se conserva al buscar (campo oculto) |
| — | — | R11 Los enlaces de categoría conservan el orden |
| — | — | R13 La paginación solo aparece si hay más de una página |
| — | — | R14 Una consulta extra, `SELECT COUNT(*)`, en cada carga |
| — | — | R17 Detalles de accesibilidad y estilo (`aria-*`, píldoras) |

### El conteo

El autor declaró 10 decisiones, 3 con ⚠️. El revisor encontró 17, 9 con ⚠️.

| | Coinciden | Solo el autor | Solo el revisor |
|---|---|---|---|
| Decisiones | 9 del autor, que cubren 10 del revisor (la 7 del autor equivale a R6 + R12) | 1 (enlaces para el orden, no un desplegable) | 7 (R2, R8, R10, R11, R13, R14, R17) |
| Con ⚠️ | 2 ("Destacados"; página fuera de rango sin aviso) | 1 (mover `SEARCH_MAX_LENGTH`: el revisor la anota sin ⚠️) | 7 (R2, R3, R4, R6, R7, R8, R9) |

De las 7 ⚠️ que solo marcó el revisor, 5 corresponden a decisiones que el autor anotó sin ⚠️ (R3, R4, R6, R7, R9). Las otras 2 (R2, R8) son decisiones que solo encontró el revisor.

### El contexto de la conversación principal (`/context`)

| Momento | Uso |
|---|---|
| Antes de delegar | claude-opus-5-5 · 41.7k / 1.0M tokens (4%) |
| Cuando volvió el resultado | claude-opus-5-5 · 48.8k / 1.0M tokens (5%) |

### El recorrido del subagente

En la carpeta `subagents/` de la conversación `e0417249`, vista con el servidor MCP `conversaciones` sin abrir los archivos:

| Archivo | Tamaño |
|---|---|
| `agent-a15b79b896a2b9d1b.jsonl` | 364,234 bytes (355.70 KB) |
| `agent-a15b79b896a2b9d1b.meta.json` | 349 bytes |

Fecha: 2026-12-01.

## 2. Primera auditoría

**Fecha:** 2026-12-01.
**Módulo:** página de login.
**Encargo al subagente `tech-lead`:** «Audita la página de login. Usa tu rúbrica.»

Informe tal cual lo devolvió:

## Informe del Tech Lead: página de login (`src/app/ingresar/page.tsx`, `src/components/auth-form.tsx`, `loginAction` en `src/app/actions.ts:55-66`, y lo que usa de `src/lib/auth.ts`)

### Crítico
- `c:\mercadotech\src\app\actions.ts:61` · P5 · `loginAction` responde "Correo o contraseña incorrectos." sin contar nada, así que se pueden probar contraseñas sin límite. Un Grep de `rate.?limit|attempts|throttle|intentos` en `src` no devuelve nada.

### Importante
- `c:\mercadotech\.npmrc:2` · P6 · `node-options=--disable-warning=ExperimentalWarning` apaga el aviso experimental de `node:sqlite`, del que dependen el login y la sesión (`src/lib/db.ts:2`, usado en `findUserByEmail` y `startSession` de `auth.ts`).
- `c:\mercadotech\package.json:5` · P3 · No hay script `test` ni ningún archivo `*.test.*` o `*.spec.*` en `src`, así que nada prueba `loginAction`, `verifyPassword` ni `startSession`.

### Sugerencia
- `c:\mercadotech\src\app\actions.ts:57` · P2 · El tope de contraseña `slice(0, 200)` es un número suelto y repite el 200 de `actions.ts:47` (registro), en vez de ser una constante de `src/lib/constants/`.
- `c:\mercadotech\src\app\actions.ts:56` · P2 · El largo máximo del correo (`120`) es un número suelto y repite el 120 de `actions.ts:40`.
- `c:\mercadotech\src\lib\auth.ts:8` · P2 · `SESSION_DAYS = 30` (la duración de la sesión que abre el login) tiene nombre, pero está definida en `auth.ts` y no en `src/lib/constants/`, que hoy solo tiene `catalog.ts`.

P1 y P4 no dieron hallazgos:
- P1: ni la página ni el formulario tienen SQL. `loginAction` valida y delega el acceso a la base en `auth.ts`.
- P4: el login no es una página de administración.

### Nota
10 − 3 × 1 − 1 × 2 − 0,25 × 3 = 4,25

Solo reporto. Las correcciones las hace la conversación principal.

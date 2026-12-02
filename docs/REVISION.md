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

## 3. Después

**Fecha:** 2026-12-02.
**Módulo:** página de login, el mismo de la sección 2.
**Corregido por la conversación principal:** los hallazgos A, B y C de la sección 2. Los tres son sugerencias de P2 (defecto 2), y fueron los únicos de los defectos 1 y 2. Las tres constantes van ahora en `src/lib/constants/auth.ts`: `EMAIL_MAX_LENGTH`, `PASSWORD_MAX_LENGTH` y `SESSION_DAYS`. A y B también reemplazaron los números repetidos de `registerAction`, con permiso del alumno.
**Verificación:** `npm run build` terminó sin errores, y el alumno confirmó en el navegador que la página se comporta igual.
**Encargo al subagente `tech-lead`:** «Audita la página de login. Usa tu rúbrica.» Es el mismo de la sección 2.

Informe tal cual lo devolvió:

## Informe del Tech Lead: página de login (`src/app/ingresar/page.tsx`, `src/components/auth-form.tsx`, `loginAction` en `src/app/actions.ts`, `src/lib/auth.ts`, `src/lib/constants/auth.ts`)

### Crítico
- `src/app/actions.ts:56` · P5 · `loginAction` no cuenta los intentos fallidos ni frena: en la línea 62-63 solo devuelve "Correo o contraseña incorrectos" y deja reintentar sin límite. Busqué `rate.?limit|attempts|throttle|intentos` en `src` sin distinguir mayúsculas y no aparece nada.

### Importante
- `package.json:5` · P3 · No hay script `test` y no existe ningún `*.test.*` ni `*.spec.*` en `src`. Ni `loginAction`, ni `verifyPassword`, ni `startSession` tienen pruebas.
- `.npmrc:2` · P6 · `node-options=--disable-warning=ExperimentalWarning` apaga el aviso de `node:sqlite`. El login depende de esa API (`src/lib/db.ts:2`) a través de `findUserByEmail` y `startSession`.
- `src/components/auth-form.tsx:45` · P2 · El mínimo de contraseña `8` está escrito a mano aquí (y en el texto de la línea 48) y otra vez en `src/app/actions.ts:47`. No es una constante de `src/lib/constants/auth.ts`.

### Sugerencia
- `src/app/actions.ts:26` · P2 · El helper `str` tiene `max = 500` escrito a mano por defecto, y `loginAction` lo usa para `next` en la línea 59. Es un largo máximo ajustable que no está en la carpeta de constantes.

### Nota
10 − 3 × 1 − 1 × 3 − 0,25 × 1 = 3,75

Preguntas que no dieron hallazgos en este alcance:
- **P1:** la página y el formulario no tienen SQL. `loginAction` deja las consultas a `src/lib/auth.ts`, y ese archivo no valida nada ni devuelve JSX.
- **P4:** el control de rol es para la administración, no para el login. De paso vi que `isAdmin` existe en `src/lib/auth.ts:14` y que las acciones de productos lo usan.

Sobre la revisión:
- Revisé el árbol de trabajo actual. `src/app/actions.ts` y `src/lib/auth.ts` tienen cambios sin commit, y `src/lib/constants/auth.ts` es un archivo nuevo sin seguimiento. Ese archivo ya saca `EMAIL_MAX_LENGTH`, `PASSWORD_MAX_LENGTH` y `SESSION_DAYS`, así que esos valores no cuentan como hallazgos.
- Solo reporto; la corrección la hace la conversación principal.

### Hallazgo por hallazgo

| Hallazgo | Defecto | Antes (§2) | Después (§3) |
|---|---|---|---|
| Login sin límite de intentos | 5 (extra) · P5 | Crítico, `actions.ts:61` | Sigue: crítico, `actions.ts:56`. No se tocó (S7) |
| Aviso experimental silenciado | 6 (extra) · P6 | Importante, `.npmrc:2` | Sigue: importante, `.npmrc:2`. No se tocó: fuera de los defectos 1 y 2 |
| Sin pruebas | 3 · P3 | Importante, `package.json:5` | Sigue: importante, `package.json:5`. No se tocó (S6) |
| **A** · Tope de contraseña `200` suelto y repetido | 2 · P2 | Sugerencia, `actions.ts:57` | **Ya no aparece.** Ahora es `PASSWORD_MAX_LENGTH` |
| **B** · Largo del correo `120` suelto y repetido | 2 · P2 | Sugerencia, `actions.ts:56` | **Ya no aparece.** Ahora es `EMAIL_MAX_LENGTH` |
| **C** · `SESSION_DAYS` fuera de la carpeta de constantes | 2 · P2 | Sugerencia, `auth.ts:8` | **Ya no aparece.** Ahora vive en `constants/auth.ts` |
| Mínimo de contraseña `8` repetido | 2 · P2 | No apareció | **Nuevo**, importante: `auth-form.tsx:45` y `actions.ts:47`. Ya estaba en el commit `3929114`, así que la corrección no lo introdujo. La primera auditoría no lo vio |
| `str` con `max = 500` por defecto | 2 · P2 | No apareció | **Nuevo**, sugerencia: `actions.ts:26`. También estaba en `3929114` y la primera auditoría no lo vio |

Los dos hallazgos nuevos son del defecto 2 y quedan anotados, sin corregir. Los tres que se eligieron eran los únicos de la sección 2.

### La nota

| | Cálculo | Nota |
|---|---|---|
| Antes (§2) | 10 − 3 × 1 − 1 × 2 − 0,25 × 3 | **4,25** |
| Después (§3) | 10 − 3 × 1 − 1 × 3 − 0,25 × 1 | **3,75** |

La nota bajó medio punto, aunque los tres hallazgos corregidos desaparecieron. Las tres sugerencias corregidas sumaban 0,75. La segunda auditoría encontró dos defectos que ya estaban en el código, un importante (−1) y una sugerencia (−0,25). Con el mismo encargo y el mismo código de fondo, el revisor no da la misma lista dos veces. Una sola auditoría no sirve como inventario completo.

### El inventario de daños contra el Tech Lead

"Sin que nadie le dijera dónde" significa que el encargo solo nombró el módulo, y la rúbrica dice qué buscar pero no en qué archivo ni en qué línea.
Hay un matiz: P5 y P6 se escribieron a partir de las filas 5 y 6 del inventario. El Tech Lead sabía qué buscar en esos dos casos, aunque no dónde.
Las dos auditorías cubrieron solo la página de login, así que todo lo que el inventario anotó fuera de ese módulo quedó fuera de su alcance.

| # · Defecto del inventario (`00-ANTES.md` §5) | Estado en el inventario | 1.ª auditoría (§2) | 2.ª auditoría (§3) | ¿Lo encontró? |
|---|---|---|---|---|
| 1 · Componentes que consultan la BD | NO APARECIÓ | P1 sin hallazgos | P1 sin hallazgos | No había nada que encontrar, y no inventó nada |
| 2 · Valores ajustables incrustados | APARECIÓ | Sí: `actions.ts:56` (el `slice(0, 200)` del inventario) y `auth.ts:8` (`SESSION_DAYS`), además del `120` | Sí: el `8` y el `500`, que el inventario no listaba | **Sí**, la parte que cae en el login. Las otras líneas del inventario (`actions.ts:92,142,145`, `cart-button.tsx:21`, `productos/page.tsx`, `products.ts`) están fuera del módulo |
| 3 · Cero pruebas | APARECIÓ | Sí, P3 | Sí, P3 | **Sí**, las dos veces |
| 4 · Seguridad abierta (`/admin` sin rol) | APARECIÓ | No: P4 quedó fuera de alcance | No: P4 quedó fuera de alcance | **No.** No es una falla de la rúbrica: el defecto vive en `/admin` y se auditó el login. Hace falta una auditoría de `/admin` para saber si P4 lo detecta |
| 5 · *(extra)* Login sin límite de intentos | APARECIÓ | Sí, P5, crítico | Sí, P5, crítico | **Sí**, las dos veces. P5 sabía qué buscar |
| 6 · *(extra)* Aviso experimental silenciado | APARECIÓ | Sí, P6 | Sí, P6 | **Sí**, las dos veces. P6 sabía qué buscar |

**Lo que deja para la rúbrica.** Dentro del módulo no se le escapó ningún defecto del inventario. Lo que falló fue la constancia: el `8` repetido y el `500` ya estaban en la primera auditoría, y P2 no los marcó. El Grep de P2 (`[<>]=? ?[0-9]{2,}|= [0-9_]{2,}`) exige dos cifras o más, así que no puede encontrar un `8` ni un `minLength={... 8}`. Falta que P2 busque también los números de una cifra en comparaciones y atributos como `minLength` y `maxLength`. El `max = 500` sí coincide con ese Grep. Que la primera auditoría no lo reportara es un problema de constancia del revisor, no del patrón.

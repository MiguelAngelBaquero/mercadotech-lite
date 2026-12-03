# CLAUDE.md: MercadoTech

## Qué es esto
Tienda de práctica del curso. Cada regla sale de una fila del inventario de daños (`docs/00-ANTES.md` §5).

## Comandos
- `npm run dev` · `npm run build` · `npm run start` · `npm run lint`
- `npm run db:reset`: borra la base local.
- Pruebas: `npm test` (Vitest, `*.test.ts` junto a su módulo). Tiene que pasar antes de dar algo por terminado;
  el hook `Stop` (`.claude/hooks/exigir-pruebas.js`) lo exige. No digas que pasaron sin haberlo corrido.
  Verificación: `npm test` debe terminar con `Tests  N passed (N)` y sin `failed`. Hoy: 3 de 3.

## Reglas de arquitectura
- Ningún valor ajustable se escribe como número suelto en el código que lo usa. Hoy están sueltos en
  `actions.ts:56,92,142,145`, `cart-button.tsx:21`, `auth.ts:8`, `productos/page.tsx:36` y `products.ts:52,68,85`.
  Verificación: `grep -rnE "slice\(0, ?(80|200)\)|> ?99|SESSION_DAYS =|1_000_000|100_000|limit = [0-9]" src --exclude-dir=constants`
  debe devolver vacío. Hoy devuelve 10 líneas.
- El aviso experimental de `node:sqlite` (`src/lib/db.ts:2`) no se silencia.
  Verificación: `grep -n "disable-warning" .npmrc` debe devolver vacío. Hoy devuelve la línea 2.

## Valores ajustables
- Viven en `src/lib/constants/`, la ruta que busca el inventario. Esa carpeta todavía no existe.
- La moneda ya vive en un solo sitio: `src/lib/format.ts:5`.

## Estado de la interfaz
Se exige, aunque hoy no se cumpla:
- Búsqueda, categoría, orden y página viven en la URL (`q`, `cat`, `orden`, `pagina`). Se leen de
  `searchParams` en `src/app/productos/page.tsx`, y los enlaces se arman con `catalogHref`.
  Hoy solo se leen `q` y `cat` (líneas 36-37); no hay orden, paginación ni `catalogHref`.
  Verificación: `grep -n "sp\.\(q\|cat\|orden\|pagina\)" src/app/productos/page.tsx` debe mostrar los cuatro. Hoy muestra 2 líneas.

## Seguridad
Se cumple:
- Solo entra a `/admin` y crea o borra productos quien tenga su correo en `ADMIN_EMAILS` (`.env.local`,
  correos separados por coma). Sin la variable, nadie es administrador. Lo decide `isAdminEmail`
  (`src/lib/admin.ts`, probado en `admin.test.ts`), y lo comprueban en el servidor
  `src/app/admin/page.tsx` y `src/app/actions.ts` mediante `isAdmin`.
  Verificación: `grep -n "isAdmin(user)" src/app/admin/page.tsx src/app/actions.ts` debe mostrar las 3 líneas
  (página, crear, borrar) y `grep -n "ADMIN_EMAILS" src/lib/admin.ts` debe devolver algo.

Se exige, aunque hoy no se cumpla:
- `loginAction` (`actions.ts:54`) cuenta los intentos fallidos y frena. Hoy no lo hace.
  Verificación: `grep -rniE "rate.?limit|attempts|throttle|intentos" src` debe devolver algo. Hoy devuelve vacío.

# CLAUDE.md: MercadoTech

## Qué es esto
Tienda de práctica del curso. Cada regla sale de una fila del inventario de daños (`docs/00-ANTES.md` §5).

## Comandos
- `npm run dev` · `npm run build` · `npm run start` · `npm run lint`
- `npm run db:reset`: borra la base local.
- Pruebas: todavía no hay, y no hay script `test` (`npm test` → `Missing script: "test"`). No digas que las pruebas pasaron.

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
Se exige, aunque hoy no se cumpla:
- Solo una cuenta con rol de administrador entra a `/admin` y carga productos. Hoy entra cualquier cuenta con
  sesión: `admin/page.tsx:26` y `actions.ts:129` solo comprueban `if (!user)`, y la tabla `users` no tiene rol.
  Verificación: `grep -rniE "role|is_admin|isAdmin" src | grep -v 'role="'` debe mostrar la comprobación
  en esos dos archivos. Hoy solo devuelve el comentario de `actions.ts:127`.
- `loginAction` (`actions.ts:54`) cuenta los intentos fallidos y frena. Hoy no lo hace.
  Verificación: `grep -rniE "rate.?limit|attempts|throttle|intentos" src` debe devolver algo. Hoy devuelve vacío.

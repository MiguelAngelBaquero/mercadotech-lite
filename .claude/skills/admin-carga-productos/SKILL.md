---
name: admin-carga-productos
description: Exige que solo una cuenta con rol de administrador entre a /admin y cargue productos; hoy no se cumple, porque admin/page.tsx:26 y actions.ts:129 solo comprueban si hay sesión. Úsala al crear o cambiar cualquier página bajo /admin o cualquier acción que cree o modifique productos, por ejemplo: "crea /admin/pedidos", "agrega editar producto en el panel", "protege /admin". No cubre el login ni sus intentos fallidos, ni el checkout, ni los topes de precio o stock, que son valores ajustables del CLAUDE.md.
---

# Solo un administrador entra a /admin y carga productos

Sale de la fila 4 del inventario de daños (`docs/00-ANTES.md` §5), forma 1: "admin sin control de quién la usa".

## La regla

Se exige, aunque hoy no se cumpla:
solo una cuenta con rol de administrador entra a `/admin` y carga productos.

## Hoy no se cumple

- Hoy entra cualquier cuenta con sesión: `src/app/admin/page.tsx:26` y `src/app/actions.ts:129` solo comprueban `if (!user)`.
- La tabla `users` no tiene rol. Sus columnas son `id, name, email, password_hash, created_at` (`src/lib/db.ts`).
- `src/app/actions.ts:127` lo dice en un comentario: `// Por ahora cualquier usuario con sesión puede cargar productos (sin roles).`

## Pasos

1. Antes de tocar nada, corre la verificación de abajo y anota lo que devuelve. Es el punto de partida.
2. Si la tarea crea o cambia una página bajo `/admin`, esa página comprueba el rol de administrador, no solo que haya sesión. Un `if (!user)` solo no cumple la regla.
3. Si la tarea crea o cambia una acción que crea o modifica productos, esa acción comprueba el rol de administrador en el servidor, no solo que haya sesión.
4. No confundas la comprobación del checkout (`src/app/actions.ts:76`, también `if (!user)`) con esta regla. El checkout no es de administración.
5. Al terminar, vuelve a correr la verificación. No digas que la regla se cumple si la salida no muestra la comprobación en los dos archivos.

## Verificación

`grep -rniE "role|is_admin|isAdmin" src | grep -v 'role="'` debe mostrar la comprobación
en esos dos archivos. Hoy solo devuelve el comentario de `actions.ts:127`.

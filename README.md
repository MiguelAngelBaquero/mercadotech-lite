# MercadoTech

Tienda web de práctica (catálogo, carrito, pedidos, login y panel `/admin`) en Next.js 16 y SQLite (`node:sqlite`).
Se generó con Claude Code en la sesión 1 y desde entonces se gobierna con un contrato, un revisor, permisos, hooks, CI y un plugin, cada pieza medida en `docs/`.

## Cómo correrlo

Requisito: Node.js 22.13 o superior (probado con 24.13).

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # Vitest
```

- La primera vez se crea `data/mercadotech.db` con 36 productos de ejemplo. `npm run db:reset` (con la app detenida) la borra y se vuelve a crear al arrancar.
- Para entrar a `/admin`, crea `.env.local` con `ADMIN_EMAILS=tu@correo` (varios, separados por coma). Sin la variable, nadie es administrador.
- Versión optimizada: `npm run build` y `npm run start`.

## Dónde está cada pieza del gobierno

| Pieza | Archivo | Nació en | Registro |
|---|---|---|---|
| Contrato | `CLAUDE.md` | Sesión 2 (`a66b2cb`, Fase 2.1) | `docs/MEDICIONES.md` (fila S2) |
| Skill | `.claude/skills/admin-carga-productos/SKILL.md` | Sesión 4 (`177d184`) | `docs/DECISIONES.md` |
| Revisor | `.claude/agents/tech-lead.md` | Sesión 5 (`3a32bb0`, Fase 5.2) | `docs/REVISION.md` |
| Permisos | `.claude/settings.json` | Sesión 6 (`90874ed`, Fase 6.1) | `docs/PERMISOS.md` |
| Hooks | `.claude/hooks/bloquear-peligroso.js` (`PreToolUse`), `.claude/hooks/exigir-pruebas.js` (`Stop`) | Sesión 6 (`72f2d19`, Fase 6.2; `81f1e38`, Fase 6.3) | `docs/PERMISOS.md` · `docs/BITACORA.md` |
| CI y revisión | `.github/workflows/ci.yml`, `.github/workflows/claude-review.yml` | Sesión 7 (`e9100ee`, Fase 7.2) | `docs/BITACORA.md` (Sesión 7) · `docs/SECRETOS.md` |
| Plugin | `plugin/`, `.claude-plugin/marketplace.json` | Sesión 8 (`50f53c2`, Fase 8.1) | `docs/PLUGIN.md` |

El punto de partida está en `docs/00-ANTES.md` y el guion de la presentación en `docs/SHOWCASE.md`.

## Pendiente

- Defectos abiertos del inventario (`docs/00-ANTES.md` §5): el 2 (valores sueltos), el 5 (login sin límite de intentos) y el 6 (aviso de `node:sqlite` silenciado en `.npmrc`). El `CLAUDE.md` tiene el grep de cada uno.
- No hay edición de productos ni gestión de estados del pedido. El carrito no cobra: registra el pedido y descuenta stock.
- Los textos de envío, garantía y cambios son de ejemplo.

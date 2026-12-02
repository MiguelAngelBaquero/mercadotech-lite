# Verificación de partida: Sesión 4

Fecha: 2026-12-01

## Versiones

- claude: 2.1.317 (Claude Code), mínimo 2.1.283: OK
- node: v24.13.0
- npm: 11.8.0
- npx: 11.8.0
- git: 2.56.1.windows.1
- python: 3.14.0

## Commit de arranque

`d86247a docs: close Sesión 3 with the cost rule`, con el árbol limpio (`git status --short` vacío).

## Reglas de CLAUDE.md (37 líneas) y propuesta

| # | Línea | Regla | Propuesta | Por qué / tipo de tarea |
|---|---|---|---|---|
| 1 | 4 | Cada regla sale de una fila del inventario (`docs/00-ANTES.md` §5) | Siempre | Contexto del proyecto, cuesta una línea |
| 2 | 7 | Comandos: `npm run dev`/`build`/`start`/`lint` | Siempre | Casi cualquier tarea ejecuta o comprueba algo |
| 3 | 8 | `npm run db:reset` borra la base local | Siempre | Aviso de acción destructiva: tiene que estar antes de que haga falta |
| 4 | 9 | No hay pruebas ni script `test`; no decir que pasaron | Siempre | Evita afirmar algo falso al cerrar cualquier tarea |
| 5 | 12 | Ningún valor ajustable como número suelto (más su verificación con grep) | A veces | Escribir o cambiar código con límites, topes, cantidades máximas, duración de sesión o precios |
| 6 | 16 | El aviso experimental de `node:sqlite` no se silencia | Siempre (dudosa) | El aviso sale en cada `npm run dev`, así que la tentación de apagarlo aparece en cualquier tarea, no solo en las de base de datos |
| 7 | 20 | Los valores ajustables viven en `src/lib/constants/` | A veces | El mismo tipo de tarea que la regla 5 |
| 8 | 21 | La moneda ya vive en `src/lib/format.ts:5` | A veces | El mismo tipo de tarea que la regla 5, más mostrar precios |
| 9 | 25 | Búsqueda, categoría, orden y página en la URL (`q`, `cat`, `orden`, `pagina`, `catalogHref`) | A veces | Tocar el catálogo `/productos`: filtros, orden, paginación, enlaces |
| 10 | 32 | Solo un administrador entra a `/admin` y carga productos | A veces | Tocar `/admin`, la carga de productos, usuarios o roles |
| 11 | 36 | `loginAction` cuenta los intentos fallidos y frena | A veces | Tocar el login o la autenticación |

Las reglas 5, 7 y 8 forman un solo bloque, "valores ajustables", y comparten el mismo tipo de tarea. Lo elijo yo en la fase 4.1.

## Defectos del inventario que aparecieron (`docs/00-ANTES.md` §5)

- 2 · Valores ajustables incrustados: **APARECIÓ** (parcial: la moneda ya está centralizada en `format.ts:5`)
- 3 · Cero pruebas: **APARECIÓ**
- 4 · Seguridad abierta: **APARECIÓ** (forma 1: cualquier cuenta recién registrada entra a `/admin`)
- 5 · *(extra)* Login sin límite de intentos: **APARECIÓ** (fuera de la lista)
- 6 · *(extra)* `node:sqlite` experimental con el aviso silenciado: **APARECIÓ** (fuera de la lista)
- (El 1, componentes que consultan la BD: NO APARECIÓ)

## LA CARPETA DE MIS CONVERSACIONES

```
Conversaciones en: C:\Users\migue\.claude\projects\c--mercadotech
```

## Veredicto

Terreno listo para la Sesión 4: versiones al día, repo limpio en `d86247a`, sin `.claude/skills/` ni `.mcp.json`.

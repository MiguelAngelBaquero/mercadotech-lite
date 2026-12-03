# Verificación de partida: Sesión 8

Fecha: 2026-12-03. Solo lectura: no cambié ningún archivo salvo este.

## Versiones

| Herramienta | Versión | ¿Cumple? |
|---|---|---|
| claude | 2.1.334 | Sí (mínimo 2.1.283) |
| node | v24.13.0 | Sí |
| git | 2.56.1.windows.2 | Sí |
| `claude plugin --help` | Funciona: muestra `configure`, `details`, `disable`, `enable`, `eval`… | Sí |

## Repositorio

- `git status -sb`: `## main...origin/main`, sin cambios pendientes y sin commits por subir.
- `git log --oneline -1`: `0582e8d docs: close Sesión 7 with the team setup`. Es el commit esperado.
- `origin/main` también apunta a `0582e8d`: está subido.

## Piezas

| Pieza | Dónde | Estado |
|---|---|---|
| Skill | `.claude/skills/admin-carga-productos/SKILL.md` | `name: admin-carga-productos`. Su descripción dice que `/admin` "hoy no se cumple" y cita `admin/page.tsx:26` y `actions.ts:129`, pero eso se arregló en `58dcac8` (Fase 7.3): la descripción está atrasada. Cita archivos y líneas de esta app: es la que no sirve fuera de casa (decisión 8) |
| Tech Lead | `.claude/agents/tech-lead.md` | `name: tech-lead` · `tools: Read, Grep, Glob` |
| Hook PreToolUse | `.claude/hooks/bloquear-peligroso.js` | Existe. Registrado con el matcher `Bash\|PowerShell\|Read\|Grep\|Glob` |
| Hook Stop | `.claude/hooks/exigir-pruebas.js` | Existe. Registrado en `Stop` |
| Probador | `.claude/hooks/probar-hooks.js` | Existe, con 23 casos |

## Red de la sesión 6

- Los tres archivos están. Las marcas de la versión 2.1 también: el matcher con las dos consolas, y la ruta con la letra de unidad pasada a mayúscula (`exigir-pruebas.js:20`).
- `bloquear-peligroso.js` también tiene la regla 1b (líneas 40-53: la consola no toca `.claude/settings.json`, `.claude/hooks/` ni los docs protegidos), y ninguno de los 23 casos la prueba.
- `probar-hooks.js`: lo corrió la persona, porque la regla 1b bloquea al agente cualquier comando que nombre `.claude/hooks/`, como en la sesión 7. Salida final: `23 de 23 casos dan lo esperado.` Es la red 2.1.

## Las dos cosas del punto 5 (sin cambiar nada)

1. `bloquear-peligroso.js:56` compara contra `"tech-lead"` exacto: `e.agent_type === "tech-lead"`. Dentro del plugin, el agente se llama `<plugin>:tech-lead` y ese bloqueo no se aplicaría.
2. `exigir-pruebas.js:25` corre `npm test` siempre que haya cambios fuera de `docs/`. No mira si `package.json` tiene script `test`. En una carpeta sin pruebas, bloquearía cada vez que el agente quiere terminar.

Las dos son como en la versión 2.1. Funcionan bien en este proyecto. La Fase 8.1 las adapta solo en la copia que va al plugin.

## Output style

No hay: `.claude/output-styles/` no existe. Según la decisión 7, no entra en el plugin y no se inventa uno.

## Tablas en docs/

Existen las siete: `MEDICIONES.md`, `COSTOS.md`, `REVISION.md`, `PERMISOS.md`, `SECRETOS.md`, `INYECCION.md`, `DECISIONES.md`.

## Plugin

No existen ni `plugin/` ni `.claude-plugin/`.

## Veredicto

Todo está listo para la 8.1: versiones, commit `0582e8d` subido, piezas, tablas y la red 2.1 con 23 de 23. Lo único pendiente es la descripción atrasada de la Skill.

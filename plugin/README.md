# red-de-seguridad

Una red de seguridad para Claude Code, sacada del proyecto de práctica MercadoTech.

## Qué trae

| Pieza | Archivo | Qué hace |
|---|---|---|
| Tech Lead | `agents/tech-lead.md` | Subagente que revisa código con una rúbrica de seis preguntas, informa archivo, línea y severidad, y calcula una nota. Solo tiene `Read`, `Grep` y `Glob`: no edita. Dentro del plugin se llama `red-de-seguridad:tech-lead`. |
| Hook `PreToolUse` | `scripts/bloquear-peligroso.js` | Frena en Bash y en PowerShell `git reset --hard`, `git checkout --`, `git restore`, `git push --force`, `git clean -f` y el borrado recursivo de carpetas. Impide que el Tech Lead lea `docs/`. |
| Hook `Stop` | `scripts/exigir-pruebas.js` | Si cambió algo fuera de `docs/` y el proyecto tiene script `test`, corre `npm test`. Si falla, Claude no puede darse por terminado. Sin script `test`, no exige nada. |
| Probador | `scripts/probar-hooks.js` | 27 casos que les pasan eventos falsos a los dos hooks. `node scripts/probar-hooks.js` → `27 de 27`. |

Los hooks se registran en `hooks/hooks.json` con `${CLAUDE_PLUGIN_ROOT}`. Vigilan
`Bash|PowerShell|Read|Grep|Glob` y `Stop`.

Tenlo en cuenta: la rúbrica del Tech Lead salió de los daños de una tienda Next.js.
Las preguntas P4 (rol en `/admin`), P5 (intentos en el login) y P6 (`node:sqlite`)
pueden no aplicar a tu proyecto: ahí responde "ninguno".

## Cómo se instala

Desde la carpeta del proyecto donde lo quieres, siempre con alcance local, para no
tocar tu configuración global:

```
claude plugin marketplace add <ruta-al-repositorio> --scope local
claude plugin install red-de-seguridad@mercadotech-plugins --scope local
```

`<ruta-al-repositorio>` es la carpeta que contiene `.claude-plugin/marketplace.json`.
Para quitarlo:

```
claude plugin uninstall red-de-seguridad@mercadotech-plugins --scope local
```

No lo instales en un proyecto que ya tiene estos mismos hooks en su
`.claude/settings.json`: correrían dos veces.

## Qué quedó fuera, y por qué

El criterio fue uno: ¿sirve en un proyecto que no es el de origen?

| Pieza | Por qué no viaja |
|---|---|
| Skill `admin-carga-productos` | Cita archivos y líneas de MercadoTech, y su regla solo tiene sentido en esa app. Además su descripción estaba atrasada. |
| Matriz de permisos (`.claude/settings.json`) | Protege archivos y comandos de MercadoTech. Cada proyecto decide la suya. |
| Regla 1b del hook `PreToolUse` | Protegía la configuración y dos docs de MercadoTech. |
| Servidor MCP `conversaciones` | Apunta a una carpeta de la máquina de origen. |
| Output style | No existía ninguno. No se inventó. |
| Workflows de CI y de revisión | Son de GitHub Actions, no de Claude Code. |

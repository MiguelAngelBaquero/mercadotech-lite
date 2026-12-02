# Decisiones

| si necesitas | usas | mi caso |
|---|---|---|
| Una regla que vale siempre | CLAUDE.md | "El aviso experimental de `node:sqlite` (`src/lib/db.ts:2`) no se silencia." |
| Un procedimiento que vale a veces | Skill | `admin-carga-productos`: solo un administrador entra a `/admin` y carga productos. |
| Datos o acciones de un sistema externo | MCP | `conversaciones` (filesystem, `--read-only`): lee mis conversaciones en `~/.claude/projects/c--mercadotech` sin poder tocarlas. |
| Trabajo largo que no debe ensuciar mi contexto | subagente | Revisar el commit `f2a4cc8` de la tarea patrón contra su enunciado, sin `docs/`: el revisor encontró 17 decisiones no pedidas (9 con ⚠️), y el autor había declarado 10 (3 con ⚠️). |
| Algo que se cumpla aunque el modelo no obedezca | hook | `bloquear-peligroso.js` en `PreToolUse`: frena `git reset --hard`, `push --force` y `rm -rf` en cualquier parte del comando, en Bash y en PowerShell, y que el Tech Lead lea `docs/`. Ninguna regla de permisos distinguía ni una cosa ni la otra. |

Antes de escribir una regla me pregunto cuándo la necesito y quién la hace cumplir: siempre, el contrato; a veces, una Skill; afuera, un MCP; sin excusas, un hook.

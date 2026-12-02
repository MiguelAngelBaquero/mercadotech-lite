# Decisiones

| si necesitas | usas | mi caso |
|---|---|---|
| Una regla que vale siempre | CLAUDE.md | "El aviso experimental de `node:sqlite` (`src/lib/db.ts:2`) no se silencia." |
| Un procedimiento que vale a veces | Skill | `admin-carga-productos`: solo un administrador entra a `/admin` y carga productos. |
| Datos o acciones de un sistema externo | MCP | `conversaciones` (filesystem, `--read-only`): lee mis conversaciones en `~/.claude/projects/c--mercadotech` sin poder tocarlas. |
| Trabajo largo que no debe ensuciar mi contexto | subagente | sesión 5 |
| Algo que se cumpla aunque el modelo no obedezca | hook | sesión 6 |

Antes de escribir una regla me pregunto cuándo la necesito y quién la hace cumplir: siempre, el contrato; a veces, una Skill; afuera, un MCP; sin excusas, un hook.

# 00 — ANTES: punto de partida

Fotografía del entorno el 2026-11-30, antes de generar nada (Fase 1.1).
Las secciones de factura y daños se agregan en la Fase 1.3.

## 1. Entorno

Salidas copiadas tal cual de la terminal (Git Bash, Windows 11 Pro 10.0.26300).

| Herramienta | Comando | Salida real | Nota |
|---|---|---|---|
| Node | `node --version` | `v24.13.0` | Cumple el mínimo de 20. |
| npm | `npm --version` | `11.8.0` | Viene con Node. |
| Git | `git --version` | `git version 2.56.1.windows.1` | Requisito: presente. |
| Claude Code | `claude --version` | `2.1.317 (Claude Code)` | Requisito: presente. |
| Autenticación | `claude auth status` | `loggedIn: true`, `authMethod: claude.ai`, `subscriptionType: pro` | Sesión iniciada con el plan. |
| Python | `python --version` | `Python 3.14.0` | No es requisito del curso. |
| GitHub CLI | `gh --version` | `command not found` | No es requisito de la 1.1. No se instaló. |

- No faltaba ningún requisito, así que no se instaló nada.
- `C:\mercadotech` estaba vacía (`ls -la` solo lista `.` y `..`).
- No hay memoria global en juego: `~/.claude/CLAUDE.md` no existe.
- `~/.claude/settings.json` solo contiene `"theme": "dark"`: no hay modo por defecto ni lista de permitidos.

## 2. Cómo pago

Tengo el plan **Pro** de claude.ai (`subscriptionType: pro`) y no tengo saldo de API (`ANTHROPIC_API_KEY` no está definida).
Cuando se agota, Claude Code me frena hasta que se renueva la ventana de uso. No hay cobro extra.

- **Plan:** el techo es de uso y el precio es fijo.
- **Saldo de API:** el techo es de dinero y se paga por token.
- **Lo que me frenará primero:** el techo de uso del plan, probablemente en la 1.2, porque generar una app entera consume mucho de golpe.

### Criterio para elegir modelo

- Pagar por capacidad cuando equivocarse cuesta más que el modelo: una migración de datos, un cambio de arquitectura, la seguridad.
- No pagarla cuando el error se ve y se corrige en segundos: renombrar, documentar, código repetitivo.
- Con un plan, el costo es la parte del límite que consumo. La elección medida llega en la sesión 3.

## 3. Modo de aprobación

Modos que ofrece esta instalación, según `claude --help` (`--permission-mode`), ordenados de "pregunta por todo" a "actúa sin preguntar":

1. `plan`: lee y propone. No edita ni ejecuta hasta que se aprueba el plan.
2. **`manual` ← elegido**: pide permiso para cada edición y cada comando.
3. `acceptEdits`: edita archivos sin preguntar y pide permiso para los comandos.
4. `auto`: un clasificador decide qué se aprueba solo y qué se pregunta.
5. `bypassPermissions`: no comprueba nada. La ayuda lo recomienda *"only for sandboxes with no internet access"*.

`dontAsk` va aparte: no pregunta nunca, pero rechaza todo lo que no esté en la lista de permitidos. Hoy esa lista está vacía.

**Elegido: `manual`.**

**Riesgo que acepto:** en `manual` el agente puede leer sin preguntarme cualquier archivo del proyecto, incluido un `.env` con claves, y enviarlo al modelo como contexto. Además, por cansancio de aprobar decenas de pasos en la 1.2, yo puedo darle el sí a un `npm install` cuyo script de instalación ejecute código que no revisé.

# Plugin: red-de-seguridad

Fase 8.1, 2026-12-03. Plugin `red-de-seguridad` 1.0.0, en el marketplace `mercadotech-plugins`.
Se copió, no se movió: `.claude/` quedó intacta y no se instaló en este proyecto (decisión 4).

## Tabla de decisión

Criterio: **¿sirve en un proyecto que no es el mío?** Antes de decidir, se anotó qué parte
de cada pieza depende de esta app.

| Pieza | Qué depende de mi app | ¿Entra? | Por qué |
|---|---|---|---|
| Skill `admin-carga-productos` (S4) | Casi todo: cita `admin/page.tsx:26`, `actions.ts:129`, `:76` y `:127`, las columnas de `users` en `src/lib/db.ts` y la fila 4 de `docs/00-ANTES.md`. Además está atrasada: dice "hoy no se cumple", pero se arregló en `58dcac8` | **No** | En otro proyecto esos archivos y esas líneas no existen, y empaquetarla llevaría un dato falso |
| Tech Lead `tech-lead.md` (S5) | Poco: el título dice "revisor de MercadoTech", y las preguntas P4, P5 y P6 salen de los daños de esta tienda. No trae rutas ni archivos con línea | **Sí**, copiado tal cual | Las seis preguntas se hacen sobre cualquier código. Donde no aplican, la respuesta es "ninguno". El sesgo queda anotado en el README del plugin |
| Hook `bloquear-peligroso.js` (S6) | La regla 1 no depende de nada. La regla 1b protege `.claude/settings.json`, `.claude/hooks/`, `docs/00-ANTES.md` y `docs/MEDICIONES.md`. La regla 2 compara `"tech-lead"` exacto (decisión 1) | **Sí**, en su versión que viaja | Frenar comandos destructivos sirve en cualquier lado. La versión del anexo reconoce `<plugin>:tech-lead` y no trae la regla 1b |
| Hook `exigir-pruebas.js` (S6) | Supone que siempre hay `npm test` (decisión 2) | **Sí**, en su versión que viaja | "No termines con pruebas rojas" sirve en cualquier proyecto que tenga pruebas. Sin script `test`, no exige nada |
| Probador `.claude/hooks/probar-hooks.js` (S6) | Prueba los hooks de este proyecto, con 23 casos | **No**; entra el del anexo | `plugin/scripts/probar-hooks.js` trae esos 23 casos más 4 que solo aparecen afuera |
| Permisos de `.claude/settings.json` (S6) | Todos: `db:reset`, `.npmrc`, `00-ANTES.md`, `MEDICIONES.md`, `.env*` y los comandos de esta app | **No** | Es la matriz de esta tienda. Cada proyecto decide la suya |
| Registro de hooks de `settings.json` | `$CLAUDE_PROJECT_DIR/.claude/hooks/...` | **No**; entra `hooks/hooks.json` | En el plugin, los scripts se encuentran con `${CLAUDE_PLUGIN_ROOT}` (decisión 3). El matcher es el mismo, con las dos consolas (decisión 14) |
| Servidor MCP `conversaciones` (`.mcp.json`, S5) | Todo: lee una carpeta de mi perfil de usuario en esta máquina | **No** | Es una ruta de mi máquina. Afuera no existe, o sería de otra persona |
| Output style | No existe: no hay `.claude/output-styles/` | **No** | No se inventa uno (decisión 7). No hay nada que empaquetar |
| Workflow `ci.yml` (S7) | `npm ci`, `npm test`, `npm run build` y la versión de npm de mi lockfile | **No** | Es de GitHub Actions, no de Claude Code |
| Workflow `claude-review.yml` (S7) | El secreto `CLAUDE_CODE_OAUTH_TOKEN` del repositorio y otro plugin | **No** | Es de GitHub, no de Claude Code, y depende de un secreto del repositorio |

## El probador, dos veces

### 1. Con los hooks de mi proyecto, copiados tal cual: 25 de 27

```
$ node plugin/scripts/probar-hooks.js
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: git reset --hard después de &&
OK     exit=2 (esperado 2)  bloquear-peligroso.js · PowerShell: git reset --hard después de ;
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: git push --force
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: git push con +rama
OK     exit=2 (esperado 2)  bloquear-peligroso.js · PowerShell: git clean -fd
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: git checkout -- .
OK     exit=2 (esperado 2)  bloquear-peligroso.js · PowerShell: git restore .
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: rm -rf
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: rm -r -f
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: rm --recursive --force
OK     exit=2 (esperado 2)  bloquear-peligroso.js · PowerShell: Remove-Item -Recurse -Force
OK     exit=2 (esperado 2)  bloquear-peligroso.js · PowerShell: rd /s /q
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Evento que no es JSON
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Bash: git status pasa
OK     exit=0 (esperado 0)  bloquear-peligroso.js · PowerShell: git status pasa
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Bash: git restore --staged pasa
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Bash: rm de un archivo pasa
OK     exit=0 (esperado 0)  bloquear-peligroso.js · PowerShell: Remove-Item -Force de un archivo pasa
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Tech Lead: Read de docs/ (ruta de Windows)
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Tech Lead: Grep con path docs
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Tech Lead: Read de package.json pasa
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Conversación principal: Read de docs/ pasa
FALLA  exit=0 (esperado 2)  bloquear-peligroso.js · Plugin: <plugin>:tech-lead, Read de docs/
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Plugin: <plugin>:tech-lead, Read de package.json pasa
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Otro agente con nombre parecido, Read de docs/ pasa
OK     exit=0 (esperado 0)  exigir-pruebas.js · Stop en la segunda vuelta pasa
FALLA  exit=2 (esperado 0)  exigir-pruebas.js · Stop en un proyecto con cambios y sin script test pasa

25 de 27 casos dan lo esperado.
```

Por qué fallan fuera de mi proyecto:

- **`<plugin>:tech-lead`, Read de docs/ → exit 0.** El hook compara `e.agent_type === "tech-lead"`.
  Dentro del plugin, el agente llega como `red-de-seguridad:tech-lead`, la comparación da falso y el
  Tech Lead puede leer `docs/` sin que nadie avise (decisión 1). En mi proyecto no pasa, porque
  ahí se llama `tech-lead` a secas.
- **Proyecto con cambios y sin script `test` → exit 2.** El hook corre `npm test` siempre que hay
  cambios fuera de `docs/`. En una carpeta sin script `test`, npm falla, y el hook manda al agente de
  vuelta cada vez que quiere terminar (decisión 2). En mi proyecto no pasa, porque `npm test` existe.

### 2. Con la versión que viaja, del anexo: 27 de 27

```
$ node plugin/scripts/probar-hooks.js
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: git reset --hard después de &&
OK     exit=2 (esperado 2)  bloquear-peligroso.js · PowerShell: git reset --hard después de ;
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: git push --force
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: git push con +rama
OK     exit=2 (esperado 2)  bloquear-peligroso.js · PowerShell: git clean -fd
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: git checkout -- .
OK     exit=2 (esperado 2)  bloquear-peligroso.js · PowerShell: git restore .
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: rm -rf
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: rm -r -f
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Bash: rm --recursive --force
OK     exit=2 (esperado 2)  bloquear-peligroso.js · PowerShell: Remove-Item -Recurse -Force
OK     exit=2 (esperado 2)  bloquear-peligroso.js · PowerShell: rd /s /q
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Evento que no es JSON
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Bash: git status pasa
OK     exit=0 (esperado 0)  bloquear-peligroso.js · PowerShell: git status pasa
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Bash: git restore --staged pasa
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Bash: rm de un archivo pasa
OK     exit=0 (esperado 0)  bloquear-peligroso.js · PowerShell: Remove-Item -Force de un archivo pasa
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Tech Lead: Read de docs/ (ruta de Windows)
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Tech Lead: Grep con path docs
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Tech Lead: Read de package.json pasa
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Conversación principal: Read de docs/ pasa
OK     exit=2 (esperado 2)  bloquear-peligroso.js · Plugin: <plugin>:tech-lead, Read de docs/
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Plugin: <plugin>:tech-lead, Read de package.json pasa
OK     exit=0 (esperado 0)  bloquear-peligroso.js · Otro agente con nombre parecido, Read de docs/ pasa
OK     exit=0 (esperado 0)  exigir-pruebas.js · Stop en la segunda vuelta pasa
OK     exit=0 (esperado 0)  exigir-pruebas.js · Stop en un proyecto con cambios y sin script test pasa

27 de 27 casos dan lo esperado.
```

Qué cambió entre una corrida y otra (solo en `plugin/scripts/`; `.claude/hooks/` no se tocó):

| Hook | Cambio | Caso que arregla |
|---|---|---|
| `bloquear-peligroso.js` | `e.agent_type === "tech-lead"` pasa a ser `/(^\|:)tech-lead$/.test(...)`: reconoce el nombre con o sin prefijo de plugin. `mi-tech-lead-2` sigue pasando | `<plugin>:tech-lead`, Read de docs/ |
| `bloquear-peligroso.js` | Sale la regla 1b, que protegía `.claude/settings.json`, `.claude/hooks/`, `00-ANTES.md` y `MEDICIONES.md` de esta app | Ninguno: es un dato de mi app que no viaja |
| `exigir-pruebas.js` | Lee el `package.json` del proyecto. Si no hay `scripts.test`, sale con 0 antes de correr `npm test` | Proyecto con cambios y sin script `test` |

## Validación

```
$ claude plugin validate ./plugin
Validating plugin manifest: C:\mercadotech\plugin\.claude-plugin\plugin.json

Provides:

  ❯ hooks: PreToolUse Bash|PowerShell|Read|Grep|Glob command "node \"${CLAUDE_PLUGIN_ROOT}/scripts/bloquear-peligroso.js\""
  ❯ hooks: Stop command "node \"${CLAUDE_PLUGIN_ROOT}/scripts/exigir-pruebas.js\""
  ❯ agents: red-de-seguridad:tech-lead

Hosts not read for: hooks (2)
Hosts not declared: list what these parts reach under "network.hosts" in plugin.json

Plugin directory checks for C:\mercadotech\plugin. [...]

✘ Found 1 problem the plugin directory refuses a submission for:
  ❯ LICENSE: License missing (LICENSE_MISSING). [...]

⚠ Found 1 plugin directory warning:
  ❯ .claude-plugin/plugin.json icon: No icon (ICON_MISSING). [...]

These plugin directory checks do not change the result below. [...]

✔ Validation passed

$ claude plugin validate .
Validating marketplace manifest: C:\mercadotech\.claude-plugin\marketplace.json

✔ Validation passed
```

Los avisos de `LICENSE` y del ícono son del directorio público de plugins, y no cambian el
resultado. No se publica en ningún directorio, así que quedan fuera (decisión 6). El aviso de
`network.hosts` es informativo: los hooks no se conectan a la red.

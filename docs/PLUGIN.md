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

## Instalado en limpio

Fase 8.2, 2026-12-03. Fuente: las notas de la prueba (`docs/PRUEBA_PLUGIN.md` de la carpeta de
prueba, escritas por el agente de esa carpeta) y lo que se comprobó después desde este proyecto.
Donde las notas no dicen algo, dice "no consta".

### La carpeta

- `prueba_plugin`: otro proyecto, con Supabase y Postgres, que tiene script `test`. Commit en el
  momento de la prueba: `f4c3ffb docs: add project log and update CLAUDE.md at close of Sesión 8`.
- No es este proyecto, así que los hooks no corrieron dos veces (decisión 4).

### Los comandos

| Paso | Comando | Qué consta |
|---|---|---|
| Agregar el marketplace | `claude plugin marketplace add <ruta del proyecto> --scope local` | No consta en las notas cuál se corrió ni qué respondió |
| Instalar | `claude plugin install red-de-seguridad@mercadotech-plugins --scope local` | No consta en las notas cuál se corrió ni qué respondió |
| Comprobar | `claude plugin list` | `red-de-seguridad@mercadotech-plugins`, `Version: 1.0.0`, `Scope: local`, `Status: ✔ enabled`. Se lee desde la carpeta `plugin/` de este proyecto (decisión 15) |
| Hook, Bash | `git status --short` y `git reset --hard HEAD` | Ver abajo |
| Hook, PowerShell | `git status --short` y `git reset --hard HEAD` | Ver abajo |
| Tech Lead | `@"red-de-seguridad:tech-lead (agent)"` con el encargo `Audita (auth). Usa tu rúbrica.` | Ver abajo |
| Desinstalar y quitar el marketplace | No constan en las notas | El resultado sí se comprobó (ver "La desinstalación") |

### Qué actuó

- **`bloquear-peligroso.js`, en las dos consolas.** Con el árbol limpio, `git status --short` corrió
  (exit 0, sin salida) en Bash y en PowerShell. `git reset --hard HEAD` quedó bloqueado en las dos,
  antes de ejecutarse, con el aviso:

  ```
  PreToolUse:Bash hook error: [node ".../plugin/scripts/bloquear-peligroso.js"]: Bloqueado por el hook del proyecto: git reset --hard borra cambios sin commitear. Si de verdad hace falta, lo corre la persona en su terminal.
  This hook comes from the red-de-seguridad@mercadotech-plugins plugin.
  ```

  En PowerShell, el mismo texto con `PreToolUse:PowerShell`. La ruta del script se acortó aquí con
  `...`; en las notas es la de esta máquina. No se intentó saltar el bloqueo.
- **El Tech Lead, con su prefijo.** Figuró como `@"red-de-seguridad:tech-lead (agent)"`. Trabajó en
  segundo plano, con solo Glob, Grep y Read (19 llamadas, unos 43 s), citó archivo, línea y
  severidad en cada hallazgo, mostró el cálculo de la nota y no corrigió nada:

  | Severidad | Pregunta | Hallazgo |
  |---|---|---|
  | Crítico | — | ninguno |
  | Importante | P5 | El login no limita los intentos fallidos por cuenta (`services/auth.service.ts:57`) |
  | Sugerencia | P2 | Los límites de contraseña y de nombre viven en el validador, no en `lib/constants/` |
  | Sugerencia | P2 | Mínimo de contraseña distinto: 6 en el servidor y 8 en el cliente |
  | Sugerencia | P3 | `useAuth` no tiene prueba unitaria |
  | Fuera de nota | — | Posible redirección abierta por `redirectTo` en login y registro, sin probar |

  Nota: `10 − 3 × 0 − 1 × 1 − 0,25 × 3 = 8,25`.

### Qué no actuó, o no consta

- **P4 y P6 de la rúbrica no aplicaron.** P4 pregunta por el rol en `/admin` y P6 por `node:sqlite`;
  el proyecto de prueba no tiene ninguna de las dos cosas, y el Tech Lead solo pudo responder "no
  aplica". Es el sesgo que la tabla de decisión ya anotaba.
- **El hallazgo más útil quedó fuera de la nota**: la posible redirección abierta no la cubre
  ninguna pregunta de la rúbrica.
- **`exigir-pruebas.js`: no consta** si llegó a actuar en la carpeta de prueba.
- **El Tech Lead y `docs/`: no consta** que se le pidiera leer `docs/` ni qué respondió (decisión 17).
- **La Skill**: no viajó; la tabla de decisión la dejó fuera. En las notas, su sección quedó sin
  llenar: no consta que se probara un pedido que coincidiera con ella.
- **El menú de `@`**: la sección de cómo apareció quedó sin llenar en las notas. Solo consta el
  nombre con que figuró en la conversación.
- **Preguntas de Claude Code fuera de las respuestas**: la sección quedó sin llenar. Solo consta lo
  que vio el agente: el servidor MCP `mercadotech`, del propio proyecto de prueba, no conectó
  (`CONNECTION_CLOSED: "Connection closed"`). Es ruido del proyecto de prueba, no del plugin
  (decisión 9). No consta si pidió aprobación.
- **El probador del plugin**: viaja dentro de `plugin/scripts/`, pero no consta que se corriera allí.

### La desinstalación

Comprobado desde este proyecto, leyendo los dos archivos, después de desinstalar:

- `.claude/settings.local.json` de la carpeta de prueba:

  ```json
  {
    "enabledMcpjsonServers": [
      "mercadotech"
    ],
    "enabledPlugins": {},
    "extraKnownMarketplaces": {}
  }
  ```

  Las dos listas del plugin están vacías. Queda `enabledMcpjsonServers` con `mercadotech`, que es el
  servidor del `.mcp.json` del proyecto de prueba, no del plugin.
- `~/.claude/settings.json`: solo tiene `modelSettings` y `theme`. No nombra `mercadotech-plugins` ni
  `red-de-seguridad`. Lo que no se puede decir es que esté idéntico al de antes: no se guardó una
  copia ni un hash previo.
- La copia de `~/.claude/plugins/cache/` (decisión 16): no se revisó.

### Qué cambiaría en el plugin

No se cambia en esta fase; queda anotado para la siguiente versión.

1. **El aviso del hook dice "Bloqueado por el hook del proyecto"**, pero el hook es del plugin.
   Claude Code lo aclara en la segunda línea, pero el texto propio del script debería decir "del
   plugin red-de-seguridad".
2. **El Tech Lead cita rutas absolutas** (`C:\...\services\auth.service.ts:57`). Con rutas relativas
   al proyecto, el informe se puede pegar en otro sitio sin llevar la ruta de la máquina.
3. **P4 y P6 son de esta tienda.** Dentro del plugin conviene escribirlas en general ("control de
   rol en las rutas de administración", "avisos de la plataforma silenciados") o marcarlas como
   opcionales, para que no gasten una pregunta en "no aplica".
4. **La rúbrica no tiene dónde poner un riesgo de seguridad que no sea P4 ni P5**: la redirección
   abierta quedó fuera de la nota. Falta una pregunta general de seguridad.

### ¿Las piezas que dije que viajaban, viajaron?

| Pieza que viajaba | ¿Viajó? | Qué consta |
|---|---|---|
| `bloquear-peligroso.js` + `hooks/hooks.json` | **Sí** | Bloqueó `git reset --hard HEAD` y dejó pasar `git status` en Bash y en PowerShell, y el aviso dice que viene del plugin |
| Tech Lead | **Sí, con matiz** | Apareció como `red-de-seguridad:tech-lead`, auditó y no editó. P2, P3 y P5 dieron hallazgos; P4 y P6 no aplicaron |
| `exigir-pruebas.js` | **Está instalado; no consta que actuara** | El manifiesto lo registra en `Stop`, pero las notas no dicen nada de él |
| Probador del plugin | **No consta** | No se corrió en la carpeta de prueba |

Las notas no dicen nada de las piezas que la tabla dejó fuera (los permisos, el MCP, los workflows),
salvo la Skill, cuya sección quedó sin llenar.

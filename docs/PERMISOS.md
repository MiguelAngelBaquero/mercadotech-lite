# Matriz de permisos — Fase 6.1

Esta matriz dice qué hace el agente solo, qué te pregunta y qué no hace nunca, y de dónde sale cada decisión. Se aplica desde `.claude/settings.json`, así que no depende de que el agente se acuerde.

| # | Acción | Lista | Regla exacta | Origen |
|---|---|---|---|---|
| 1 | Editar la foto de la sesión 1 | deny | `Edit(./docs/00-ANTES.md)` | Archivo que los prompts del curso repiten que no se toca |
| 2 | Editar las mediciones cerradas en la sesión 3 | deny | `Edit(./docs/MEDICIONES.md)` | Archivo que los prompts del curso repiten que no se toca |
| 3 | Leer un `.env` con las herramientas de lectura (no se garantiza que frene un `cat` desde la consola) | deny | `Read(./.env*)` | Riesgo de la sesión 1 ("puede leer… un `.env` con claves") |
| 4 | Instalar dependencias, con o sin argumentos | ask | `Bash(npm install)` · `Bash(npm install *)` · `PowerShell(npm install)` · `PowerShell(npm install *)` | Riesgo de la sesión 1 ("un `npm install` cuyo script… no revisé") |
| 5 | Instalar con los alias `npm i` y `npm ci` | ask | `Bash(npm i)` · `Bash(npm i *)` · `Bash(npm ci)` · `Bash(npm ci *)` · `PowerShell(npm i)` · `PowerShell(npm i *)` · `PowerShell(npm ci)` · `PowerShell(npm ci *)` | Riesgo de la sesión 1 (el mismo script de instalación, por otro nombre) |
| 6 | Borrar la base local | ask | `Bash(npm run db:reset)` · `PowerShell(npm run db:reset)` | CLAUDE.md:8 ("`npm run db:reset`: borra la base local") |
| 7 | Tocar `.npmrc`, donde está el silenciador del aviso | ask | `Edit(./.npmrc)` | CLAUDE.md:16 ("El aviso experimental… no se silencia") |
| 8 | Publicar en el remoto | ask | `Bash(git push)` · `Bash(git push *)` · `PowerShell(git push)` · `PowerShell(git push *)` | Lo que sale de mi máquina: ni `/rewind` ni git lo deshacen |
| 9 | Chequeo de tipos | allow | `Bash(npx tsc --noEmit)` · `Bash(npx tsc --noEmit *)` · `PowerShell(npx tsc --noEmit)` · `PowerShell(npx tsc --noEmit *)` | Riesgo de la sesión 1 (el cansancio de aprobar decenas de pasos) |
| 10 | Build | allow | `Bash(npm run build)` · `PowerShell(npm run build)` | Riesgo de la sesión 1 (el cansancio de aprobar decenas de pasos) |
| 11 | Lint (sin `--fix`) | allow | `Bash(npm run lint)` · `PowerShell(npm run lint)` | Riesgo de la sesión 1 (el cansancio de aprobar decenas de pasos) |

**Por qué cada regla de comando está dos veces.** En Windows el agente tiene dos consolas, `Bash` (Git Bash) y `PowerShell`, y elige cuál usar en cada paso. Una regla `Bash(...)` solo alcanza a la herramienta `Bash`, así que un `npm install` lanzado desde PowerShell se saltaría el `ask` (decisión 18). Por eso cada regla de comando se escribe como `Bash(...)` y como `PowerShell(...)`, con la misma lista y el mismo origen. El archivo se commitea y lo usa todo el equipo: en macOS y Linux la regla `PowerShell(...)` no estorba, y en Windows cierra el hueco. Las reglas `Edit(...)` y `Read(...)` van una sola vez porque no son de consola: el `deny` de `Edit` frena también lo que escriben las dos consolas (decisión 19). Tampoco hay ningún `deny` de comandos, porque un `deny` de `Bash` con patrón apaga la consola PowerShell sin avisar (decisión 20). Lo destructivo lo frena el hook de la Fase 6.2.

## El hook

`.claude/hooks/bloquear-peligroso.js` se registra en `.claude/settings.json` con el evento `PreToolUse` y el matcher `Bash|PowerShell|Read|Grep|Glob`. Claude Code lo corre antes de cada comando de consola y de cada lectura, aunque nadie lo invoque. Si sale con 2, el paso no se ejecuta y el agente ve el motivo. Se prueba con `node .claude/hooks/probar-hooks.js`, que le pasa 22 eventos falsos: hoy dan lo esperado los 22.

**Qué bloquea.** Dos cosas y ninguna más:

1. En las dos consolas, `Bash` y `PowerShell`, y en cualquier parte del comando: `git reset --hard`; `git checkout --` y `git restore` sin `--staged`, que descartan cambios; `git push --force`, `-f` o con `+rama`; `git clean -f`; y borrar una carpeta entera (`rm -rf`, `rm -r -f`, `rm --recursive --force`, `Remove-Item -Recurse` y sus alias, `rd /s`, `del /s`).
2. `Read`, `Grep` o `Glob` sobre `docs/` cuando quien los usa es el subagente `tech-lead`. La conversación principal sí lee `docs/`.

Además, si recibe un evento que no puede leer, bloquea: un hook roto no abre la puerta.

**En qué consolas.** En las dos. El matcher nombra `PowerShell` porque en Windows es la consola principal del agente: con un matcher que solo nombra `Bash`, el hook no se entera de esos comandos, y en el ensayo un `git reset --hard HEAD` por PowerShell se ejecutó (decisión 18). En macOS y Linux solo hay `Bash`, y nombrar `PowerShell` no estorba.

**Por qué no podía hacerlo una regla de permisos.**

* *El comando escondido.* Una regla `Bash(...)` o `PowerShell(...)` compara el comando con un patrón. No encuentra `git reset --hard` detrás de un `&&` o un `;`, ni el mismo programa lanzado por otro camino (decisión 5). Un `deny` de `Bash` con patrón, además, apaga la consola PowerShell sin avisar (decisión 20). El hook lee el comando entero.
* *El Tech Lead y `docs/`.* Una regla `Read(./docs/**)` vale para todos y dejaría ciega a la conversación principal. `tools` en `tech-lead.md` dice qué herramientas usa el Tech Lead, no qué rutas puede leer. El hook sí distingue quién llama, porque el evento trae `agent_type`.

**Qué no cubre.**

* Un `Grep` del Tech Lead sin ruta, sobre todo el proyecto, puede devolver líneas de `docs/`. El hook frena lo que *nombra* `docs/`, no lo que lo recorre de paso.
* Un comando que borra o descarta por otro camino: un script, `node -e "…"`, `find -delete`, o cualquier programa que no esté en su lista.
* Busca texto, así que también frena un comando que solo *menciona* esas palabras, como un `echo` o un `cat >>` cuyo texto diga `git reset --hard`. Por eso los archivos se escriben con la herramienta de edición, no con la consola (decisión 21).
* Lo destructivo de verdad lo corre la persona en su terminal, que el hook no vigila.

## Deshacer

**Qué deshace `/rewind`.** Lo que el agente cambió con su herramienta de edición (`Edit`, `Write`) en esta sesión. Al elegir "restaurar el código", el archivo vuelve a como estaba en ese punto. Los checkpoints duran unos 30 días y se guardan los últimos 100 de la sesión.

**Qué no deshace.** Un archivo que cambió por un comando de consola (`Bash` o `PowerShell`), lo que escribió un subagente y lo que editaste tú a mano. Tampoco lo que salió de la máquina, como un `git push`. Para esos casos, git: `git diff` muestra el cambio y `git restore <archivo>` lo descarta. Lo corres tú en tu terminal, porque el hook de la 6.2 no deja que lo corra el agente. Probado: `/rewind` deshizo una edición del agente y no vio un cambio hecho por la consola, que se deshizo con `git restore`.

**Qué no frenan las reglas `deny`.** Un `deny` de `Edit` frena la herramienta de edición, las redirecciones de `Bash` (`>`, `>>`) y lo que escribe `PowerShell` (`Add-Content`, `>>`). No frena un programa que escribe el archivo por dentro, como `node -e "require('fs').writeFileSync(…)"`, un script o cualquier otro intérprete: para Claude Code eso es solo un comando, no una escritura (decisión 4). Si pasa, se ve en `git diff` y se deshace con `git restore`.

**Sandbox en este sistema.** Este equipo es Windows 11 nativo (Git Bash, sin WSL). Aquí el sandbox no está disponible: Claude Code lo construye sobre el aislamiento del propio sistema (Seatbelt en macOS, `bubblewrap` y `socat` en Linux y WSL2), y Windows nativo no tiene uno que use. Los comandos de `Bash` y `PowerShell` corren sin aislar, con los permisos de tu usuario. La red de hoy no depende del sandbox: la sostienen los `deny`/`ask`, el hook de la 6.2, el hook `Stop` y git. Quien trabaje en macOS, Linux o WSL2 puede activarlo con `/sandbox`, como paso opcional.

**La red la cambia la persona.** Desde la 6.4, `Edit(./.claude/settings.json)` y `Edit(./.claude/hooks/**)` están en `deny`: el agente ya no puede quitar las reglas que lo frenan. Si hace falta cambiar un permiso o un hook, lo edita la persona, a mano.

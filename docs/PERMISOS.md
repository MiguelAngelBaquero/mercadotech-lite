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

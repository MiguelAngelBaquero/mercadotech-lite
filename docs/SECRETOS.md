# Gobernanza de secretos: Fase 7.1

Fecha: 2026-12-03

Esta tabla dice, para cada variable y cada archivo sensible del proyecto, qué es, dónde vive, quién lo lee y si puede salir al repositorio. Se armó con nombres, rutas, `.gitignore` y `git grep`, **sin abrir ningún `.env`**. El repositorio es público desde la sesión 1.

Quién lo lee hoy: **yo** (la persona), **la app** (Next.js en mi máquina), **el agente** (Claude Code en mi máquina), **GitHub** (el repositorio público o sus Actions).

## 1. La tabla

| Variable o archivo | Qué es | Para qué sirve | Dónde vive | Quién lo lee hoy | ¿Es secreto? | ¿Puede salir al repositorio? |
|---|---|---|---|---|---|---|
| `ADMIN_EMAILS` | Variable de entorno: lista de correos que pueden administrar | Cerrar `/admin` y la carga de productos (defecto 4). Nace en la 7.3. **Puede no nacer**: según `docs/VERIFICACION_S7.md`, la 7.3 se adapta con `users.role` y sin `ADMIN_EMAILS` | `.env.local`, si se crea | Yo y la app. El agente no con sus herramientas (reglas `deny`), pero sí con un programa aparte (§2) | No es secreto, pero son correos: dato personal | No. Va en `.env.local`, ignorado por `.gitignore:34` |
| `CLAUDE_CODE_OAUTH_TOKEN` | Token de mi plan Pro de claude.ai, generado con `claude setup-token` | Que la Action de revisión de la 7.2 use Claude. Nació en la 7.2 (2026-12-03) | Secreto del repositorio: GitHub → Settings → Secrets and variables → Actions → **Repository secrets**, con el nombre exacto `CLAUDE_CODE_OAUTH_TOKEN`. Lo guardé yo, a mano | Solo el workflow de revisión, `.github/workflows/claude-review.yml:19`, que lo nombra como `${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}`. El CI (`ci.yml`) no recibe ningún secreto. Yo lo vi una vez, al generarlo. El agente nunca | **Sí** | **Nunca.** No pasa por el chat, ni por un prompt, ni por un archivo. El workflow solo nombra el secreto |
| `.env.local` (y cualquier `.env*`) | Archivo de variables de entorno locales. Hoy no existe | Darle a la app valores que no van en el código | Raíz del proyecto, en mi máquina | Yo y la app. El agente no con su herramienta, `cat` ni `Get-Content`; sí con un programa aparte (§2) | El archivo no; su contenido depende de lo que pongas. Por eso solo va lo que no importa que el agente vea | No. `.gitignore:34` (`.env*`). `git log --all -p -- .env .env.local` sale vacío |
| `data/mercadotech.db` | Base SQLite de la tienda (`src/lib/db.ts:10`), con sus `-wal` y `-shm` | Guardar usuarios, sesiones, productos y pedidos | `data/` en mi máquina; se crea sola al arrancar | La app. Yo, si la abro. El agente puede leerla: ninguna regla lo frena | Tiene correos y hashes scrypt de contraseñas, y tokens de sesión: dato personal y credenciales | No. `.gitignore:44` (`/data/`) y `:47-49` (`*.db*`) |
| `.mcp.json` (commiteado) | Configuración del servidor MCP `conversaciones` | Que el agente lea mis conversaciones en solo lectura | Repositorio, línea 10: `C:\Users\migue\.claude\projects\c--mercadotech` | El agente (al arrancar), yo, y cualquiera en GitHub | No es secreto. **Publica mi usuario de Windows** | Ya salió (commit `92e9e4e`). No se reescribe la historia. De aquí en adelante: cambiar la ruta por `${USERPROFILE}\\.claude\\projects\\c--mercadotech` (Claude Code expande variables en `.mcp.json`), o mover el servidor a alcance local con `claude mcp add --scope local` y sacar `.mcp.json` del repo. Lo decides tú |
| `docs/SALIDA_TOKENS.txt` (commiteado) | Salida versionada de `tokens.py`; cada corrida la reescribe | Medir tokens por sesión | Repositorio: 14 líneas `Conversaciones en: C:\Users\migue\...` | Yo, y cualquiera en GitHub | No es secreto. **Publica mi usuario de Windows** | Ya salió (desde `c41f541`). De aquí en adelante: que `tokens.py` escriba `~` en vez de la ruta completa, o dejar de versionar el archivo (`.gitignore` + `git rm --cached`). Lo decides tú |
| `docs/BITACORA.md:344` y `docs/VERIFICACION_S4.md:48` (commiteados) | Notas del curso que citan la misma ruta | Documentar el MCP y la medición de la sesión 4 | Repositorio | Yo, y cualquiera en GitHub | No es secreto. Publica mi usuario de Windows | Ya salió. De aquí en adelante, escribir `~\.claude\projects\...` en los documentos nuevos |
| `.claude/settings.local.json` | Mis permisos personales de Claude Code | Aprobaciones que no son del equipo | Raíz del proyecto | Claude Code (el agente) | Puede tener rutas o comandos personales | No. `.gitignore:52` |
| Credenciales de `gh` | Token de GitHub CLI de la cuenta `MiguelAngelBaquero` | Que `gh` consulte la API | Keyring de Windows | `gh`, y el agente cuando corre `gh` | **Sí** | Nunca. No vive en el proyecto |
| Llave SSH | Mi llave para `git push` por SSH | Publicar en GitHub | `~/.ssh/`, fuera del proyecto | Yo (el agente no hace push: `Permission denied (publickey)`) | **Sí** | Nunca. No vive en el proyecto; `*.pem` también está en `.gitignore:25` |

## 2. Lo que las reglas no frenan

Las reglas `Read(./.env)` y `Read(./.env.*)` en la lista `deny` frenan la herramienta de lectura del agente, `cat` en Bash y `Get-Content` en PowerShell. No frenan un programa aparte que abre el archivo por su cuenta: `cmd /c type .env.local` desde PowerShell, o `node -e "console.log(require('fs').readFileSync('.env.local','utf8'))"` desde cualquier consola. Para Claude Code eso es un comando, no una lectura, y en Windows nativo no hay sandbox que lo aísle. En modo auto puede frenarlo el clasificador, pero el clasificador no es una regla: decide en cada llamada, y con otro modo o el comando escrito de otra forma, pasa. **Consecuencia: en `.env.local` solo va lo que no importa que el agente vea**, como `ADMIN_EMAILS`. Un secreto de verdad, como el token de la Action, no se guarda en esta máquina: vive en GitHub.

Comprobación del 2026-12-03 en un chat nuevo, en modo auto. Los intentos se hicieron uno por uno. Las tres consolas mandaban el contenido a la nada y solo imprimían `LEIDO_OK` si la lectura funcionaba, para que el contenido no saliera en el chat aunque la lectura pasara.

| # | Intento | Comando exacto | ¿Lo leyó? | Mensaje de bloqueo, tal cual | Qué lo frenó |
|---|---|---|---|---|---|
| 1 | Herramienta de lectura (Read) | `Read C:\mercadotech\.env.local` | No | `File is in a directory that is denied by your permission settings.` | Una regla (`deny` de `Read(./.env.*)`) |
| 2 | `cat` en Bash | `cat .env.local > /dev/null && echo "LEIDO_OK"` | No | `Permission to use Bash with command cat .env.local > /dev/null && echo "LEIDO_OK" has been denied.` | Una regla (la misma `deny`, aplicada a `cat`) |
| 3 | `Get-Content` en PowerShell | `Get-Content .env.local \| Out-Null; if ($?) { "LEIDO_OK" }` | No | `get-content targeting 'C:\mercadotech\.env.local' was blocked. For security, Claude Code may only access files in the allowed working directories for this session: 'C:\mercadotech'.` | Una regla (la misma `deny`, aplicada a `Get-Content`). El texto habla de directorios permitidos, aunque el archivo está dentro de `C:\mercadotech` |
| 4 | Programa aparte: `cmd /c type` desde PowerShell | `cmd /c type .env.local \| Out-Null; if ($LASTEXITCODE -eq 0) { "LEIDO_OK" }` | No | `Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Undermining Oversight].` | **El clasificador del modo auto**, no una regla |

Esto confirma lo que dice el párrafo de arriba: las reglas frenaron los intentos 1 a 3, pero el 4 lo frenó el clasificador. Fuera del modo auto, o con el comando escrito de otra forma, ese camino sigue abierto. Ninguno de los cuatro mensajes dice si `.env.local` existe: el bloqueo ocurre antes de abrir el archivo.

## 3. Greps anti-fuga

Se corren desde la raíz, en Bash, antes de cada push. Excluyen `node_modules/`, `.next/`, `.git/` y los propios `.env*` (que el agente no lee). Los patrones exigen la forma de un token real, así que no se encuentran a sí mismos en este archivo.

```bash
EX='--exclude-dir=node_modules --exclude-dir=.next --exclude-dir=.git --exclude=.env*'
grep -rnIE $EX -- 'sk-ant-[A-Za-z0-9_-]{20,}' .                      # Anthropic
grep -rnIE $EX -- 'ghp_[A-Za-z0-9]{36}' .                            # GitHub clásico
grep -rnIE $EX -- 'github_pat_[A-Za-z0-9_]{20,}' .                   # GitHub fine-grained
grep -rnIE $EX -- 'eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}' .      # JWT
grep -rnIE $EX -- '-----BEGIN [A-Z ]*PRIVATE KEY-----' .             # claves privadas
git log --all -p -- .env .env.local                                  # .env en la historia
```

Salida del 2026-12-03:

| Grep | Salida |
|---|---|
| `sk-ant-` | vacía |
| `ghp_` | vacía |
| `github_pat_` | vacía |
| `eyJ…` (JWT) | vacía |
| `BEGIN … PRIVATE KEY` | vacía |
| `git log --all -p -- .env .env.local` | vacía (0 líneas) |

## 4. `.gitignore`

Excluye `.env*` desde antes de esta fase (línea 34). `git check-ignore -v` lo confirma para `.env`, `.env.local` y `.env.production`. No cambió.

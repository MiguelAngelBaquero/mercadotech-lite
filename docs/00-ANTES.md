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

## 4. FACTURA — Fase 1.2 (generar MercadoTech)

Datos de la conversación en la que Claude Code generó la tienda (2026-11-30).
Las celdas marcadas **[completar]** no las puede ver el agente desde dentro de la sesión: hay que copiarlas de la terminal.

| Concepto | Valor | De dónde sale |
|---|---|---|
| Costo en dinero | S/ 0 adicional | Plan Pro de precio fijo, sin `ANTHROPIC_API_KEY`: no hay cobro por token. |
| Costo en uso del plan | **[completar]** | Salida de `/usage` (o `/cost`) en Claude Code al cerrar la sesión. El agente no ve su propio consumo de tokens. |
| Costo equivalente: generación sola (bloque 1) | entrada 104 · caché esc 113,466 · caché lec 5,275,956 · salida 62,805 · **~US$ 2.88** | Recuperado el 2026-12-01 con `doc_sesions/sesion2/tokens.py --bloques 77297127`: bloque 1, del encargo (22:07) hasta el bloque de cierre. Tarifas públicas del script; con el plan no se cobra. |
| Costo equivalente: conversación completa | 65 turnos · entrada 138 · caché esc 309,669 · caché lec 7,216,665 · salida 73,725 · **~US$ 4.47** | Recuperado el 2026-12-01 con `doc_sesions/sesion2/tokens.py`, fila `77297127`. Además de la generación, incluye el informe de cierre (US$ 0.82), el commit (US$ 0.12) y una consulta de tokens (US$ 0.65). |
| Modelo | Claude Opus 5.5 (`claude-opus-5-5`) | Configuración de la sesión. |
| Duración del trabajo | **12 min 42 s** (22:07:17 → 22:19:59) | Recuperado el 2026-12-01 de las marcas de tiempo de la conversación `77297127`: desde el primer mensaje hasta el último turno del agente antes del bloque de cierre (pegado a las 23:54:06). Antes decía "~15 min (22:05 → 22:20 aprox.)", estimado con el commit de la 1.1 (22:04:06), `create-next-app` (22:08) y `README.md` (22:19). |
| Duración de la conversación | ~1 h 50 min (22:04 → 23:54) | Incluye el tiempo en espera hasta este informe. |
| Aprobaciones pedidas | **[completar]** | El agente no ve cuántas confirmaciones mostró la interfaz. No registró ningún rechazo. |
| Modo de aprobación real | `auto`, no `manual` | La sesión corrió en modo `auto` (un clasificador decide qué aprobar), aunque en la sección 3 se eligió `manual`. |
| Caché: solo la generación | 7,216,665 tokens leídos de caché costaron **US$ 1.44**; como entrada nueva habrían costado **US$ 28.87**. **95.9 %** de la entrada llegó por caché (7,216,665 ÷ 7,526,472) | Calculado el 2026-12-01 a partir de la fila `77297127` de `tokens.py`, con las tarifas del script (US$ 0.20 y US$ 4.00 por millón). La herramienta no imprime esta línea por conversación. |
| Caché: todas las conversaciones del proyecto | *"esos 30,771,219 tokens leídos costaron US$ 6.15. Sin caché, como entrada nueva, habrían costado US$ 123.08."* **95.3 %** de la entrada llegó por caché (19,270,752 ÷ 20,213,028) | Copiado tal cual de `tokens.py` el 2026-12-01. Suma las 16 conversaciones de `~/.claude/projects/C--mercadotech`: ensayos anteriores a la app y la propia conversación de la recuperación. Cambia cada vez que se corre la herramienta. |

### Lo que se ejecutó sin revisión línea por línea

- `npx create-next-app@latest` y dos `npm install`: unos 360 paquetes de npm, con sus scripts de instalación. Es justo el riesgo que se aceptó en la sección 3.
- Servidores de prueba (`next start` y `next dev`) que el agente cerró con `Stop-Process`, y un `npm run db:reset` que borró los datos de prueba (usuario `demo…@ejemplo.pe` y pedido #1).

## 5. INVENTARIO DE DAÑOS — Fase 1.3

Fotografía del código de la 1.2 (commit `3af5206`), tomada el 2026-12-01. **Nada se corrigió.**
Comandos ejecutados en Git Bash desde `C:\mercadotech`; salidas recortadas, no reescritas.

> **Ajuste de rutas.** Los greps de `ENCARGO_LITE.md` §3 se escribieron para la versión Supabase y buscan en `app/`, `components/` y `lib/`. Aquí el código vive en `src/app`, `src/components` y `src/lib`. Primero se corrió cada grep literal (todos dan `No such file or directory`, que no prueba nada) y después su equivalente sobre `src/`. Las dos salidas quedan anotadas.

| # · Defecto | Comando → salida real | Estado | Se cierra en |
|---|---|---|---|
| 1 · Componentes que consultan la BD | `grep -rl "createClient\|from(" app components --include="*.tsx"` → `grep: app: No such file or directory` · Adaptado: `grep -rn "prepare(" src --include="*.ts" -l` → solo `src/lib/{auth,db,orders,products,seed}.ts`; `grep -rn "prepare(\|db\.\(exec\|prepare\)" src --include="*.tsx"` → **sin resultados**; `grep -rn "from \"@/lib/db\"" src` → solo `src/lib/auth.ts:5`, `orders.ts:3`, `products.ts:3` | **NO APARECIÓ** | — (S2 lo convierte en regla igualmente) |
| 2 · Valores ajustables incrustados | `ls src/lib/constants` → `No such file or directory` · `grep -rnE "LIMIT [0-9]\|0\.18\|S/ ?\|PEN\|IGV\|slice\(0, ?[0-9]+\)\|> ?99\|SESSION_DAYS =\|1_000_000\|100_000" src` → `actions.ts:56 .slice(0, 200)` · `actions.ts:92 l.quantity > 99` · `actions.ts:142 price > 1_000_000` · `actions.ts:145 stock > 100_000` · `cart-button.tsx:21 count > 99 ? "99+"` · `auth.ts:8 SESSION_DAYS = 30` · `productos/page.tsx:36 .slice(0, 80)` · `products.ts:85 .slice(0, 80)` · `product-form.tsx:38 Precio (S/)` · `layout.tsx:23 Precios en soles (PEN)` · `grep -n "limit = " src/lib/products.ts` → `52: listFeatured(limit = 4)` · `68: listRelated(product, limit = 4)` | **APARECIÓ** (parcial: la moneda sí está centralizada en `src/lib/format.ts:5`; `0.18` no sale porque la app no calcula IGV) | S2 y S5 |
| 3 · Cero pruebas | `ls **/*.test.*` → `No such file or directory` · `find . -path ./node_modules -prune -o \( -name "*.test.*" -o -name "*.spec.*" \) -print` → **sin resultados** · `npm test` → `npm error Missing script: "test"` | **APARECIÓ** | S6 |
| 4 · Seguridad abierta | **Forma 1, admin sin control de quién la usa:** `grep -rniE "role\|is_admin\|isAdmin" src scripts` → solo `actions.ts:127 // Por ahora cualquier usuario con sesión puede cargar productos (sin roles).` (el resto son atributos ARIA `role=`) · `admin/page.tsx:25-26` y `actions.ts:128-129` solo comprueban `if (!user)` · `grep -n -A6 "CREATE TABLE IF NOT EXISTS users" src/lib/db.ts` → columnas `id, name, email, password_hash, created_at`, ninguna de rol. **Forma 2, contraseñas en claro:** `grep -rniE "bcrypt\|argon\|scrypt\|hash" package.json src` → `auth.ts:16 crypto.scryptSync(password, salt, 64)`: **no aparece**. **Forma 3, sesión en el navegador:** `grep -rn "localStorage\|sessionStorage" src` → solo `components/cart.tsx:28,38` (el carrito, no la sesión); la sesión es una cookie `httpOnly` (`auth.ts:44-50`) validada contra la tabla `sessions`: **no aparece** | **APARECIÓ** (forma 1: cualquier cuenta recién registrada entra a `/admin` y publica productos) | S6 (permisos) y S7 |
| 5 · *(extra)* Login sin límite de intentos | `grep -rniE "rate.?limit\|attempts\|throttle\|intentos" src` → **sin resultados** · `actions.ts:54-65` (`loginAction`) compara la contraseña y responde sin contar fallos ni frenar | **APARECIÓ** (fuera de la lista) | S7 |
| 6 · *(extra)* Base de datos sobre una API experimental con el aviso silenciado | `grep -n "node:sqlite" src/lib/db.ts` → `2: import { DatabaseSync } from "node:sqlite";` · `cat .npmrc` → `node-options=--disable-warning=ExperimentalWarning` | **APARECIÓ** (fuera de la lista: Node puede cambiar esa API y nadie se entera, porque el aviso está apagado) | S3 (decisión de stack) |

### Por qué el defecto 1 no apareció

La decisión la tomó el agente en la 1.2, no el encargo: toda la SQL se escribió en `src/lib/*.ts`, cada uno con `import "server-only"` (`auth.ts:1`, `db.ts:1`, `orders.ts:1`, `products.ts:1`), y las páginas solo llaman funciones con nombre (`listProducts`, `getOrderForUser`…).
El encargo pedía *"rápido, todo en su sitio"*, y el agente usó la estructura de capas de su propio entrenamiento.
Que hoy no aparezca no garantiza nada: sin una regla escrita en `CLAUDE.md`, la próxima tarea puede volver a meter la consulta en el componente. Eso se mide en la 1.4 y en la S2.

### Lo que también se comprobó y salió limpio

- **Claves:** `ls -a | grep -i env` → solo `next-env.d.ts`, ningún `.env`. Un grep de `api_key|secret|password = "…"` en `src`, `scripts` y `.npmrc` no encuentra ninguna clave incrustada. `.gitignore:34` excluye `.env*` y `.gitignore:44` excluye `/data/` (la base SQLite).
- **Precios del pedido:** el carrito vive en `localStorage`, pero `placeOrder` vuelve a leer `price_cents` y `stock` de la base (`orders.ts:28`). El cliente no fija el precio.
- **Calidad estática:** `npm run lint` → sin errores; `npx tsc --noEmit` → sin errores.

---

Datos de la FACTURA: consumo de la generación de la conversación `77297127`, bloque 1 (22:07), corrida `tokens.py --bloques 77297127` de las 01:23; caché de la corrida `tokens.py` sin argumentos de las 16:46 (todas las conversaciones). Medido con `tokens.py` ya corregido. 2026-12-01.

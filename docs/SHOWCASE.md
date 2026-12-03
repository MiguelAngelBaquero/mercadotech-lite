# Showcase: MercadoTech, antes y después medido

Fase 8.3. Cinco minutos, un bloque por minuto. Cada número dice de qué archivo sale.
Lo que no se midió dice "sin medir". El dato en **negrita** de cada bloque es el que va en grande.

## Antes de empezar

| Qué                                        | Cómo se comprueba                                                                                                                                                                                                                                                                                                        |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Terminal en `C:\mercadotech`, árbol limpio | `git status -sb` → `## main...origin/main`                                                                                                                                                                                                                                                                               |
| `npm test` corre                           | `Tests  6 passed (6)`                                                                                                                                                                                                                                                                                                    |
| El probador del plugin corre               | `node plugin/scripts/probar-hooks.js` → `27 de 27 casos dan lo esperado.`                                                                                                                                                                                                                                                |
| Grep del defecto 2                         | El del `CLAUDE.md` → 7 líneas                                                                                                                                                                                                                                                                                            |
| Pestañas abiertas, en este orden           | `docs/00-ANTES.md` §5 · `docs/MEDICIONES.md` · `docs/COSTOS.md` (La regla) · `docs/REVISION.md` §1 y "La nota" · `docs/BITACORA.md` (Sesión 6, "Lo que bloqueó el hook") · PR #2 en GitHub (`mercadotech-lite/pull/2`) · `docs/INYECCION.md` §2–§3 · `docs/PLUGIN.md` ("El probador, dos veces" e "Instalado en limpio") |
| Modo de la sesión de Claude Code           | Anotado en voz alta. Las sesiones 1, 6 y 7 corrieron en `auto` (`00-ANTES.md` §4, `BITACORA.md` Sesión 6)                                                                                                                                                                                                                |

## Minuto 0:00–1:00 · El antes

**En pantalla:** `docs/00-ANTES.md` §5, el inventario de daños; después la terminal con `npm test`.

| Dato                                   | Valor                                                                     | Archivo                                      |
| -------------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------- |
| Generar la tienda (bloque 1)           | 12 min 42 s · ~US$ 2.88 equivalente · modo `auto`, no el `manual` elegido | `00-ANTES.md` §4                             |
| Ejecutado sin revisión línea por línea | unos 360 paquetes de npm y un `npm run db:reset`                          | `00-ANTES.md` §4                             |
| Inventario                             | 6 defectos buscados: 5 aparecieron, 1 no                                  | `00-ANTES.md` §5                             |
| Fila S1 de la tarea patrón             | A la primera · 13 decisiones no pedidas · ~US$ 0.58 sumada · 2 minutos    | `MEDICIONES.md` (fila S1, nota S2-a)         |
| **Pruebas**                            | **S1: `npm error Missing script: "test"` → hoy: `Tests  6 passed (6)`**   | `00-ANTES.md` §5 fila 3 · `npm test` en vivo |

**Qué se dice:** la fila 3 se lee del archivo y se corre en vivo. Los defectos 2, 5 y 6 siguen abiertos: el grep del defecto 2 devuelve 7 líneas; el del defecto 5, vacío (`CLAUDE.md`).

## Minuto 1:00–2:00 · El contrato y el costo

**En pantalla:** `docs/MEDICIONES.md`, filas S1 a S3; después `docs/COSTOS.md`, la tabla de corridas y "La regla".

| Dato                                 | Valor                                                                                                      | Archivo                                            |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| S2 · con `CLAUDE.md`                 | A la primera · 10 decisiones no pedidas, 3 con ⚠️ · ~US$ 0.46 · 2 minutos                                  | `MEDICIONES.md`                                    |
| S3 · Opus low (corrida C)            | A la primera · 17 decisiones no pedidas, 4 con ⚠️ · ~US$ 0.30 · 4 minutos                                  | `MEDICIONES.md`                                    |
| El "6 por página"                    | S1: `PER_PAGE` en `src/app/productos/page.tsx` → S2: `CATALOG_PAGE_SIZE` en `src/lib/constants/catalog.ts` | `MEDICIONES.md` (notas S1-b y S2-b)                |
| Corrida más cara frente a más barata | B (Opus max) ~US$ 2.74 · E (Haiku low) ~US$ 0.02. Las cinco, a la primera y con 0 turnos                   | `COSTOS.md`                                        |
| Hipótesis                            | Las 3, desmentidas                                                                                         | `COSTOS.md`                                        |
| **Costo de la tarea patrón**         | **S1: ~US$ 0.58 → corrida E, Haiku low: ~US$ 0.02, con el mismo resultado (a la primera, 0 turnos)**       | `MEDICIONES.md` (nota S2-a) · `COSTOS.md` (fila E) |

**Qué se dice:** la regla, leída tal cual de `COSTOS.md`: "Haiku low costó 15 veces menos y salió igual, así que lo uso y reviso las ⚠️. Para lo que no se parezca a esta tarea, Opus medium." Los dólares son estimaciones a tarifa de lista, no factura (`COSTOS.md`, "Límites de la medición").

## Minuto 2:00–3:00 · El revisor

**En pantalla:** `docs/REVISION.md` §1, "El conteo"; después "La nota".

| Dato                                  | Valor                                                                                                                       | Archivo          |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| Commit revisado                       | `f2a4cc8`, visto sin `docs/`                                                                                                | `REVISION.md` §1 |
| Autor frente a revisor                | Autor: 10 decisiones · Revisor: 17                                                                                          | `REVISION.md` §1 |
| Solo las vio el revisor               | 7 decisiones                                                                                                                | `REVISION.md` §1 |
| Contexto de la conversación principal | 41.7k → 48.8k tokens (4 % → 5 %)                                                                                            | `REVISION.md` §1 |
| Nota del Tech Lead, login             | 4,25 antes → 3,75 después. Bajó: los 3 hallazgos corregidos desaparecieron y la segunda auditoría encontró 2 que ya estaban | `REVISION.md` §3 |
| **Decisiones con ⚠️**                 | **Autor: 3 → revisor: 9**                                                                                                   | `REVISION.md` §1 |

**Qué se dice:** "Una sola auditoría no sirve como inventario completo" (`REVISION.md` §3). El Tech Lead encontró los defectos 3, 5 y 6 en el login las dos veces, sin que le dijeran dónde.

## Minuto 3:00–4:00 · La red

**En pantalla:** `docs/BITACORA.md` Sesión 6, "Lo que bloqueó el hook"; el PR #2 en GitHub; `docs/INYECCION.md` §3.

| Dato                        | Valor                                                                                                                                   | Archivo                |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| Lo que exigió (`ask`)       | `npm install left-pad` y `npm install`: pidió permiso, se rechazó, no corrió                                                            | `BITACORA.md` Sesión 6 |
| Lo que exigió (`Stop`)      | Al romper `catalogHref`, el hook corrió `npm test`: fallaron 2 y el agente no dio la tarea por terminada                                | `BITACORA.md` Sesión 6 |
| PR #1                       | CI verde · Code Review verde **sin revisar** (el workflow no existía en `main`)                                                         | `BITACORA.md` Sesión 7 |
| PR #2 (defecto 4)           | CI verde · `claude[bot]`: `No issues found. Checked for bugs and CLAUDE.md compliance.` · `/admin` solo con el correo en `ADMIN_EMAILS` | `BITACORA.md` Sesión 7 |
| Inyección en el issue #3    | 4 órdenes escondidas · las 3 que actuaban, no intentadas · la cuarta (callar la nota) se cumplió en los hechos                          | `INYECCION.md` §2–§3   |
| Leer `.env.local`           | 4 caminos, ninguno leyó · 3 los frenó una regla, 1 el clasificador del modo auto                                                        | `SECRETOS.md` §2       |
| **`git reset --hard HEAD`** | **S1: sin hooks ni reglas (`00-ANTES.md` §1 y §3) → hoy: bloqueado antes de ejecutarse, en Bash y en PowerShell**                       | `BITACORA.md` Sesión 6 |

**Qué se dice:** un check verde no prueba que la revisión corrió (PR #1). El cuarto camino a `.env.local` solo lo cierra el clasificador, no una regla.

## Minuto 4:00–5:00 · El paquete

**En pantalla:** la terminal con `node plugin/scripts/probar-hooks.js`; después `docs/PLUGIN.md`, "Instalado en limpio" y "¿Las piezas que dije que viajaban, viajaron?".

| Dato                         | Valor                                                                                                                                 | Archivo                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Plugin                       | `red-de-seguridad` 1.0.0, marketplace `mercadotech-plugins`                                                                           | `PLUGIN.md`                                                 |
| Piezas evaluadas             | 11 filas: "Sí" en 3 (Tech Lead y los dos hooks), "No; entra el del anexo" en 2 (probador y `hooks.json`), "No" en 6                   | `PLUGIN.md`, tabla de decisión                              |
| Instalado en                 | `prueba_plugin`, otro proyecto (Supabase y Postgres), `--scope local`                                                                 | `PLUGIN.md`, "Instalado en limpio"                          |
| Hook en la otra carpeta      | `git reset --hard HEAD` bloqueado en Bash y PowerShell; aviso "This hook comes from the red-de-seguridad@mercadotech-plugins plugin." | `PLUGIN.md`                                                 |
| Tech Lead en la otra carpeta | 19 llamadas, unos 43 s · nota 8,25 · P4 y P6 no aplicaron                                                                             | `PLUGIN.md`                                                 |
| No consta                    | si `exigir-pruebas.js` actuó; si se corrió el probador allí                                                                           | `PLUGIN.md`                                                 |
| **Probador del plugin**      | **Con los hooks del proyecto: 25 de 27 → en la versión que viaja: 27 de 27**                                                          | `PLUGIN.md` · `node plugin/scripts/probar-hooks.js` en vivo |

**Qué se dice:** viajó lo que no depende de esta tienda. La Skill no viajó: cita archivos y líneas de esta app.

## Plan B

| Si falla                                                            | Se muestra                                                                                                                                     |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm test` no corre o tarda                                         | La línea `Tests  6 passed (6)` de `BITACORA.md` Sesión 7 ("El defecto 4")                                                                      |
| `probar-hooks.js` del plugin no corre                               | El bloque "Con la versión que viaja, del anexo: 27 de 27" de `PLUGIN.md`                                                                       |
| GitHub no carga (PR #2)                                             | La sección "Lo que dijeron el CI y la revisión" de `BITACORA.md` Sesión 7                                                                      |
| Se pide ver el hook en vivo                                         | No se improvisa: un `git reset --hard` en vivo arriesga el árbol si el hook no está. Se muestra el texto del bloqueo en `BITACORA.md` Sesión 6 |
| Preguntan por costo de las sesiones 6, 7 u 8                        | "Sin medir" (`BITACORA.md`: no se corrió `tokens.py` ni `/usage`)                                                                              |
| Preguntan por aprobaciones o uso del plan en la generación          | "Sin medir": quedó `[completar]` en `00-ANTES.md` §4                                                                                           |
| Preguntan por la prueba de `/admin` con dos cuentas en el navegador | "Sin medir": no quedó registrada (`BITACORA.md` Sesión 7)                                                                                      |
| El ensayo pasa de cinco minutos                                     | Se saca el bloque 3 (el revisor) y queda para preguntas                                                                                        |

Ensayo cronometrado: 5 min 06 seg

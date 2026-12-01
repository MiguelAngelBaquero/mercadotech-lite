# Verificación de la Sesión 3

Fecha: 2026-12-01

## Versiones

- claude: 2.1.317 (Claude Code), cumple el mínimo de 2.1.283
- node: v24.13.0
- npm: 11.8.0
- git: 2.56.1.windows.1
- python: 3.14.0

## Commit de partida

`41cd7e9` docs: record the commit of the S2 pattern run. La spec esperaba `a60c1f5`; este commit solo añade una línea a `docs/MEDICIONES.md`.
El repositorio no está limpio: `docs/SALIDA_TOKENS.txt` tiene 205 líneas sin commitear (dos corridas de `tokens.py`, de las 16:46 y las 16:53).

## FACTURA (`docs/00-ANTES.md` §4), citada tal como está escrita

1. Consumo de la generación: «entrada 104 · caché esc 113,466 · caché lec 5,275,956 · salida 62,805 · **~US$ 2.88**»
2. Duración: «**12 min 42 s** (22:07:17 → 22:19:59)»
3. Caché leída: «esos 19,270,752 tokens leídos costaron US$ 3.85.»
4. Caché como entrada nueva: «Sin caché, como entrada nueva, habrían costado US$ 77.08.»

## Filas de `docs/MEDICIONES.md`

Están llenas la S1 y la S2. La S3 está vacía.

## ¿De qué bloque salió cada costo?

- FACTURA: sí lo dice. Es el «bloque 1» de la conversación `77297127`, medido con `doc_sesions/sesion2/tokens.py --bloques`. Ese script es idéntico al corregido (contiene `vistos`) y ya existía antes de la medición, pero el texto no dice «corregido».
- S1: no lo dice. Hay una cifra por enunciado, pero no dice de qué bloque sale ni con qué script se midió.
- S2: lo dice a medias. La nota S2-a dice «conversación `a18b8124`», «un solo bloque» y «`tokens.py`», pero no dice qué versión del script se usó.
- Veredicto: hay que volver a medir la S1 y la S2 con el Paso 2 de la ruta. El consumo de la FACTURA no queda pendiente.

## EL ENUNCIADO DE LA TAREA PATRÓN

Al pie de la tabla hay dos enunciados (los 2 y 3 de `TAREA_PATRON.md` §1). En la S1 se pegaron por separado y en la S2 juntos, en un solo mensaje:

«Muestra solo 6 productos por página, con enlaces para pasar de página, y que si recargo siga en la página en la que estaba.»

«Agrega al catálogo una forma de ordenar los productos por precio, de menor a mayor y de mayor a menor, y que el orden siga aplicado si recargo la página.»

## Commit de la tarea patrón (S2)

`f2a4cc8` feat: rerun the pattern task with the contract for Fase 2.3

- docs/MEDICIONES.md
- docs/SALIDA_TOKENS.txt
- src/app/productos/page.tsx
- src/lib/constants/catalog.ts
- src/lib/products.ts

No está aislado: junto con el código tiene la fila S2 y la salida de `tokens.py`. Si se revierte entero, también se borran.
Además, desde `41cd7e9` el revert ya no entra limpio: la simulación (`git merge-tree`) da conflicto en `docs/MEDICIONES.md`.

## Veredicto

Bloqueo: el commit `f2a4cc8` no está aislado, revertirlo borraría la fila S2 y ahora choca en `docs/MEDICIONES.md`. Después, volver a medir la S1 y la S2 con el Paso 2 de la ruta.

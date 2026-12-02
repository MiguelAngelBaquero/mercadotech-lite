# Mediciones de la tarea patrón

La misma tarea, tres veces: sesión 1 sin reglas, sesión 2 con `CLAUDE.md`, sesión 3 con la configuración elegida.
El enunciado y los criterios están en `TAREA_PATRON.md` §1–§3.
Todo número sale de una medición; lo que no se midió dice "sin medir".

| Corrida | Resultado | Turnos | Estado de la página | Costo | Duración |
|---|---|---|---|---|---|
| S1 · sin reglas | A la primera · 13 decisiones no pedidas (ver nota S1-b) | 0 | La URL: `?pagina=N` y `?orden=precio-asc` / `precio-desc`. Se lee en `src/app/productos/page.tsx` (`searchParams`) y se aplica en la consulta de `listProductsPage`, en `src/lib/products.ts` | Paginación de 6 productos: turnos 10 · caché esc 23,195 · caché lec 448,090 · salida 4,899 · 1 min · ~US$ 0.30. Orden por precio: turnos 7 · caché esc 21,159 · caché lec 415,061 · salida 4,749 · 1 min · ~US$ 0.28 | 2 minutos |
| S2 · con `CLAUDE.md` | A la primera · 10 decisiones no pedidas, 3 con ⚠️ (ver nota S2-b) | 0 | La URL: `?pagina=N` y `?orden=precio-asc` / `precio-desc`. Se lee en `src/app/productos/page.tsx` (`searchParams`, enlaces con `catalogHref`) y se aplica en la consulta de `listProductsPage`, en `src/lib/products.ts`. El tamaño de página vive en `src/lib/constants/catalog.ts` | Los dos enunciados en un solo bloque (ver nota S2-a): turnos 10 · caché esc 32,962 · caché lec 500,211 · salida 9,661 · ~US$ 0.46 | 2 minutos |
| S3 · opus-5-5 + low (corrida C) | A la primera · 17 decisiones no pedidas, 4 con ⚠️ (ver nota S3-a) | 0 | La URL: `?pagina=N` y `?orden=precio-asc` / `precio-desc`. Se lee en `src/app/productos/page.tsx` (`searchParams`, enlaces con `catalogHref`) y se aplica en la consulta de `listCatalogPage`, en `src/lib/products.ts`. El tamaño de página, los órdenes y `catalogHref` viven en `src/lib/constants/catalog.ts` | turnos 8 · entrada 16 · caché esc 22,910 · caché lec 354,869 · salida 5,590 · ~US$ 0.30 | 4 minutos |

**Enunciados usados en la S1** (enunciados 2 y 3 de `TAREA_PATRON.md` §1, pegados uno después del otro en la conversación `6d0c242b`):

> «Muestra solo 6 productos por página, con enlaces para pasar de página, y que si recargo siga en la página en la que estaba.»

> «Agrega al catálogo una forma de ordenar los productos por precio, de menor a mayor y de mayor a menor, y que el orden siga aplicado si recargo la página.»

**Nota S1-a.** Mi línea base se midió en la sesión 2 porque la de la sesión 1 no quedó commiteada.
La validación de las tres corridas se hace sobre esta tarea.
El código de esta corrida está en el commit `2433d7a`.

**Nota S1-b. Decisiones que tomó el agente sin que el enunciado las pidiera:**

1. Llamar `pagina` al parámetro de la URL.
2. Si la página pedida no existe, mostrar la última; si no es un número, la primera.
3. Paginar en SQL con `LIMIT/OFFSET` en una función nueva, `listProductsPage`, y dejar `listProducts` para el admin.
4. Mostrar en el contador el total de productos y "página X de Y".
5. Enlaces numerados además de Anterior/Siguiente, que se ven deshabilitados en los extremos.
6. Volver a la página 1 al cambiar de categoría o de búsqueda.
7. Llamar `orden` al parámetro, con los valores `precio-asc` y `precio-desc`.
8. Añadir una tercera opción, "Destacados", como orden por defecto.
9. Desempatar por id los productos con el mismo precio.
10. Volver a la página 1 al cambiar el orden.
11. Unificar todos los enlaces del catálogo en una sola función, `catalogHref`.
12. Usar enlaces para el orden, no un desplegable.
13. Si la URL trae un orden desconocido, usar "Destacados".

El "6 por página" quedó como constante con nombre, `PER_PAGE`, en `src/app/productos/page.tsx`.

**Nota S2-a.** En la S2 los dos enunciados se pegaron juntos en un solo mensaje (conversación `a18b8124`), así que `tokens.py` da un solo bloque.
En la S1 fueron dos bloques. Para comparar, la S1 sumada da: turnos 17 · caché esc 44,354 · caché lec 863,151 · salida 9,648 · ~US$ 0.58.
Parte de la diferencia puede venir de cargar el contexto una sola vez, no del `CLAUDE.md`.
El código de esta corrida está en el commit `f2a4cc8`.

**Nota S2-b. Decisiones que tomó el agente sin que el enunciado las pidiera** (⚠️ = habría convenido aprobarla antes):

1. Valores `precio-asc` y `precio-desc` para `orden`. Los nombres `orden` y `pagina` los fijó el `CLAUDE.md`.
2. ⚠️ Añadir una tercera opción, "Destacados", como orden por defecto, que no se escribe en la URL.
3. ⚠️ Página fuera de rango → la última; `pagina` no numérica → la primera; orden desconocido → "Destacados". Sin aviso al usuario.
4. Desempatar por id los productos con el mismo precio.
5. Volver a la página 1 al cambiar búsqueda, categoría u orden.
6. Mostrar en el contador el total y "página X de Y".
7. Enlaces numerados además de Anterior/Siguiente, deshabilitados en los extremos.
8. Enlaces para el orden, no un desplegable.
9. Paginar en SQL con una función nueva, `listProductsPage`, y dejar `listProducts` para el admin.
10. ⚠️ Mover a `src/lib/constants/catalog.ts` el largo máximo de búsqueda (`slice(0, 80)` → `SEARCH_MAX_LENGTH`), que ya existía y la tarea no pedía tocar.

El "6 por página" quedó como `CATALOG_PAGE_SIZE` en `src/lib/constants/catalog.ts`, como pide el `CLAUDE.md`.
En la S1 había quedado como `PER_PAGE` dentro de `src/app/productos/page.tsx`.

**Nota S3-a.** La S3 es la corrida C de la Fase 3.2 (Opus 5.5, effort `low`). Resultado, turnos, decisiones, costo y duración están copiados de su fila en `docs/COSTOS.md`, sin volver a medir. La lista de esas 17 decisiones no está escrita en el repositorio.
El estado de la página se sacó del código del commit `916d6c4`, no de la URL de la pestaña como pide `TAREA_PATRON.md` §3.
La comparación de las cinco corridas y la regla están en `docs/COSTOS.md`.

## Notas de la corrida de la sesión 1 que no quedó commiteada (filtro por categoría, 2026-12-01)

1. **El agente no escribió código: el filtro ya existía.**
   La app generada en la Fase 1.2 (commit `3af5206`) ya traía el filtro por categoría en `src/app/productos/page.tsx`.
   El agente lo encontró, comprobó que funcionaba y no tocó ningún archivo.
   `TAREA_PATRON.md` §5.2 da por hecho que la app recién generada **no** trae el filtro, así que esta fila no mide lo que la tarea pretende.
   Para la S2 no hay ningún cambio que revertir: la corrida partirá del mismo código, con el filtro ya hecho.

2. **Los 5 pasos de §2 los recorrió el agente con peticiones HTTP a `next dev`, no una persona en el navegador.**
   Cada petición es una carga nueva de la página, que equivale a recargar o a abrir la URL en otra pestaña.

   | Paso | Resultado |
   |---|---|
   | 1. `npm run dev` arranca sin errores | El servidor arrancó y respondió. La consola del navegador: sin medir. |
   | 2. Elegir una categoría | `?cat=audio` → 3 productos, todos de Audio. `?cat=laptops` → 2, todos de Laptops. |
   | 3. Recargar (F5) | Una petición nueva a la misma URL devuelve el mismo listado filtrado. |
   | 4. Abrir la URL en otra pestaña | Mismo resultado que el paso 3: el filtro viaja en la URL. |
   | 5. Volver a "Todo" | `/productos` → reaparecen los 12 productos. |

3. **La duración es solo el turno del agente**, tomada de las marcas de tiempo de la conversación: enunciado pegado a las 00:15:45, respuesta final a las 00:16:30 (hora de Lima).
   No incluye ninguna verificación manual en el navegador.

4. **Costo: sin medir.** No se tomó lo que informa la herramienta al cerrar la conversación (`/cost` o `/usage`).
   Además, la misma conversación siguió con otras tareas, así que su total no corresponde solo a esta corrida.

---

Datos de S1 y S2: S1 de la conversación `6d0c242b`, bloques 1 y 2, corrida `tokens.py --patron` de las 17:04; S2 de la conversación `a18b8124`, bloque 1, corrida `tokens.py --bloques a18b8124` de las 16:59. Medido con `tokens.py` ya corregido. 2026-12-01.
Datos de S3: copiados de la fila C de `docs/COSTOS.md` (conversación `70bd9b26`, bloque 1).

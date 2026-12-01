# Mediciones de la tarea patrón

La misma tarea, tres veces: sesión 1 sin reglas, sesión 2 con `CLAUDE.md`, sesión 3 con la configuración elegida.
El enunciado y los criterios están en `TAREA_PATRON.md` §1–§3.
Todo número sale de una medición; lo que no se midió dice "sin medir".

| Corrida | Resultado | Turnos | Estado de la página | Costo | Duración |
|---|---|---|---|---|---|
| S1 · sin reglas | A la primera · 13 decisiones no pedidas (ver nota S1-b) | 0 | La URL: `?pagina=N` y `?orden=precio-asc` / `precio-desc`. Se lee en `src/app/productos/page.tsx` (`searchParams`) y se aplica en la consulta de `listProductsPage`, en `src/lib/products.ts` | Paginación de 6 productos: turnos 10 · caché esc 23,195 · caché lec 448,090 · salida 4,899 · 1 min · ~US$ 0.30. Orden por precio: turnos 7 · caché esc 21,159 · caché lec 415,061 · salida 4,749 · 1 min · ~US$ 0.28 | 2 minutos |
| S2 · con `CLAUDE.md` | | | | | |
| S3 · configuración elegida | | | | | |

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

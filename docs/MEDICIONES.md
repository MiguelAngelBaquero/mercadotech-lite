# Mediciones de la tarea patrón

La misma tarea, tres veces: sesión 1 sin reglas, sesión 2 con `CLAUDE.md`, sesión 3 con la configuración elegida.
El enunciado y los criterios están en `TAREA_PATRON.md` §1–§3.
Todo número sale de una medición; lo que no se midió dice "sin medir".

| Corrida | Resultado | Turnos | Estado del filtro | Costo | Duración |
|---|---|---|---|---|---|
| S1 · sin reglas | ✅ sin intervención ⚠️ ver nota 1 | 0 | La URL (`/productos?cat=audio`) | ~US$ 0.25 (entrada 18 · caché esc 23,677 · caché lec 413,392 · salida 2,420) · recuperado el 2026-12-01 con `tokens.py --patron`, bloque 1 de `bd59cdda` | 45 s ⚠️ ver nota 3 |
| S2 · con `CLAUDE.md` | | | | | |
| S3 · configuración elegida | | | | | |

## Notas de la corrida S1 (2026-12-01)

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

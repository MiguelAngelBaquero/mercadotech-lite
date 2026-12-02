# Costos

## Hipótesis antes de medir

Fecha: 2026-12-01

1. Creo que pesan parecido: ninguna de las dos palancas mueve mi costo más del doble que la otra.
2. Creo que el effort paga más con el modelo caro, porque es el que más razona antes de responder.
3. Creo que la más cara cuesta entre 3 y 5 veces lo que cuesta la más barata.

## Corridas de la Fase 3.2

| Corrida | Modelo | Effort | Resultado | Turnos | Decisiones no pedidas | Costo | Duración |
|---|---|---|---|---|---|---|---|
| A | opus-5-5 | medium | A la primera | 0 | 15, 4 con ⚠️ | turnos 10 · entrada 20 · caché esc 27,714 · caché lec 474,537 · salida 8,280 · ~US$ 0.40 | 5 minutos |
| B | opus-5-5 | max | A la primera | 0 | 20, 5 con ⚠️ | turnos 27 · entrada 54 · caché esc 138,820 · caché lec 3,034,271 · salida 71,848 · ~US$ 2.74 | 15 minutos |
| C | opus-5-5 | low | A la primera | 0 | 17, 4 con ⚠️ | turnos 8 · entrada 16 · caché esc 22,910 · caché lec 354,869 · salida 5,590 · ~US$ 0.30 | 4 minutos |
| D | haiku-5-5 | max | A la primera | 0 | 18, 5 con ⚠️ | turnos 13 · entrada 26 · caché esc 123,437 · caché lec 1,267,689 · salida 84,736 · ~US$ 0.07 | 9 minutos |
| E | haiku-5-5 | low | A la primera | 0 | 18, 4 con ⚠️ | turnos 15 · entrada 30 · caché esc 32,138 · caché lec 779,827 · salida 12,014 · ~US$ 0.02 | 6 minutos |

Datos de A: conversación `c3ba0e82`, bloque 1, corrida `tokens.py` de las 18:04 (2026-12-01). Los dos enunciados se pegaron en un solo mensaje, igual que en la S2, así que van en un solo bloque.

Datos de B: conversación `159bf0d0`, bloque 7, corrida `tokens.py` de las 19:37 (2026-12-01). Los bloques 1 a 6 son tres intentos interrumpidos antes de la corrida, en cero y sin configuración. "El más capaz" es Opus 5.5 porque es el más capaz disponible sin créditos: Fable 5.2 está por encima, pero consume créditos y no los tengo.

Datos de C: conversación `70bd9b26`, bloque 1, corrida `tokens.py` más reciente del archivo (2026-12-01). "Effort más bajo" es `low`.

Datos de D: conversación `cfd6dc3b`, bloque 1, corrida `tokens.py` de las 20:20 (2026-12-01). "El más barato" es Haiku 5.5 y "effort más alto" es `max`.

Datos de E: conversación `a38f74d4`, bloque 1, corrida `tokens.py` de las 20:36 (2026-12-01). "El más barato" es Haiku 5.5 y "effort más bajo" es `low`. La duración es la del reloj de pared (6 minutos), no los 3 minutos que marca `tokens.py`.

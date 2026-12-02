# Costos

## Hipótesis antes de medir

Fecha: 2026-12-01

1. Creo que pesan parecido: ninguna de las dos palancas mueve mi costo más del doble que la otra.
2. Creo que el effort paga más con el modelo caro, porque es el que más razona antes de responder.
3. Creo que la más cara cuesta entre 3 y 5 veces lo que cuesta la más barata.

### Qué mostraron las corridas

1. Desmentida. El modelo mueve el costo mucho más que el effort: cambiar de modelo lo multiplica ×39 (B frente a D) y ×15 (C frente a E); cambiar el effort, ×9 (B frente a C) y ×3,5 (D frente a E).
2. Desmentida. El effort alto no compró nada con ningún modelo: B frente a C y D frente a E salieron a la primera, con 0 turnos y las mismas o más decisiones con ⚠️ (B 5 frente a C 4; D 5 frente a E 4). Lo que sí cambia con el modelo es lo que cuesta subirlo: ×9 en Opus, ×4 en Haiku.
3. Desmentida. La más cara cuesta unas 137 veces la más barata (B ~US$ 2.74 frente a E ~US$ 0.02), no entre 3 y 5.

Ninguna corrida quedó pendiente. Ningún modelo barato salió más caro que uno caro: las cinco pasaron a la primera, sin turnos de corrección. Ratios hechos con las cifras redondeadas de la tabla.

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

Límites de la medición: los dólares son estimaciones a tarifa de lista, no factura. `tokens.py` cobra la escritura en caché siempre a 1,25× (reloj de 5 minutos) y a Haiku siempre la tarifa de hasta 100.000 tokens; D leyó en promedio unos 97.500 tokens de caché por turno, así que su costo real puede ser mayor. La nota de E dice que su duración es reloj de pared; las de A a D no dicen cómo se tomaron.

## Tarifas usadas

Tarifas de lista de la API de Claude, **consultadas el 2026-11-11** (spec `Ed5_sesion3.md`, §"Las tarifas"), por millón de tokens:

| Modelo | Entrada | Escritura en caché (5 min, 1,25×) | Leído de caché | Salida |
|---|---|---|---|---|
| Opus 5.5 | $4 | $5 | $0,20 | $20 |
| Haiku 5.5 | $0,10 | $0,125 | $0,01 | $0,50 |

Los precios de Haiku 5.5 valen para prompts de hasta 100.000 tokens; por encima suben. El comentario de `tokens.py` fecha estas mismas tarifas el 2026-11-09; los valores coinciden.

## La regla

Para tareas así, entre Opus low y Opus medium no hay diferencia (~US$ 0.30 frente a ~US$ 0.40, del mismo tamaño que el ruido entre la corrida A y la S2, ~US$ 0.40 frente a ~US$ 0.46). Haiku low costó 15 veces menos y salió igual, así que lo uso y reviso las ⚠️. Para lo que no se parezca a esta tarea, Opus medium.

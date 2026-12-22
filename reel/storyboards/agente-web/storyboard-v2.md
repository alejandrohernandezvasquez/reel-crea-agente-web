# Storyboard de la versión 2

Mismo guion, voz, tiempos y colores que `storyboard.md`. Composición `AgenteWebMundoV2`, 2871 cuadros a 30 fps. Los cuadros se calculan con `cuando()`, así que cambian solos si cambia la voz.

## Música

`herramientas/musica.py` la compone con numpy, a unos 100 golpes por minuto. Cada escena lleva un número entero de golpes y todo cambio de escena cae en uno. Queda 19 LU debajo de la voz y sube 3 dB en las pausas.

| Escena | Cuadros | Música |
|---|---|---|
| 1 Gancho | 0-291 | Acordes tenues y arpegio, en tono menor |
| 2 Contraste | 291-491 | Casi silencio de 347 a 378, cuando cae el celular. El bajo entra en Con |
| 3 Tres negocios | 491-984 | Percusión suave |
| 4 Revelado | 984-1285 | Todo completo en crea-agente-web, 1008 |
| 5 Montaje | 1285-1704 | El arpegio y la percusión crecen con cada fase. Calla antes de sí, 1679, y regresa |
| 6 y 7 | 1704-2451 | Más ligera |
| 8 Cierre | 2451-2871 | Completa. Acorde final y salida gradual |

## Sonidos nuevos

Los de la versión 1 se quedan con su mismo volumen. `sfx-v2/` sale de `musica.py`; lo demás es la biblioteca CC0 de Motion Architect.

| Momento | Sonido |
|---|---|
| Los 7 cambios de escena | Barrido con el hilo de luz |
| 1, cliente · preguntarle | Barrido corto · apagado grave |
| 2, Con | Subida y brillo |
| 3, antes de cada respuesta | Tres toques bajos |
| 4, crea-agente-web | Subida y brillo largo |
| 5, cada fase · sí | Golpe suave · subida y brillo largo |
| 6, mil · tres | Toques que se aceleran · brillo |
| 7, llave · saldo · plan | Teclas bajas · un golpe por requisito |
| 8, enlace · comentarios | Brillo |

## Efectos visuales

| Cuadro | Momento | Efecto |
|---|---|---|
| Todo | Golpes de la música | El fondo se ilumina arriba y abajo, y se apaga |
| 349 | Cae el celular | Sacudida de 8 cuadros, 10 px como máximo, y chispas |
| 455 | contesta | Aro y chispas alrededor de la respuesta |
| 580 a 773 | Cada negocio | Barrido de luz sobre el navegador |
| 1008 | crea-agente-web | Un destello de 35 %, dos aros y chispas desde el orbe |
| 1682 | Clic en Sí | Aro y chispas |
| 1940 | mil | Conteo de 0 a 1,000 en 20 cuadros |
| 1997 | tres | Aro y chispas alrededor de la cifra |
| 2097 y 2132 | Haiku y Sonnet | Barrido de luz en la tarjeta |
| 2465 | Entrada del orbe | Aro |
| 2722 | comentarios | Barrido de luz en el campo |

Los subtítulos van encima y no se sacuden. Las chispas nacen fuera del texto que acompañan. En los últimos 66 cuadros no hay efectos nuevos.

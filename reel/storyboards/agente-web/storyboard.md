# Storyboard de AgenteWeb

- Formato vertical, 1080 x 1920, 30 fps. 2871 cuadros, 95.7 s.
- Voz 2, Jorge 12 % más rápida. La voz empieza 6 cuadros después de cada escena y deja 12 de aire. El cierre deja 66.
- Las escenas no se enciman en la voz. La imagen de salida dura 12 cuadros dentro de la siguiente.
- Contenido entre y 270 y 1250. Subtítulos centrados en y 1330, 69 % del alto. Nada importante después de x 940 ni de y 1536.
- Curvas de `motion.ts`. Entradas `ease.out`, salidas `ease.in`, cámara bezier(0.6, 0, 0.4, 1) medida en la referencia 3.
- Subtítulos de 1 a 3 palabras, escala 1.25 a 1 en 6 cuadros, palabra clave en acento. Medido en la referencia 1.
- El hilo es un trazo de luz turquesa a morado que sale del celular de la escena 1, une todas las escenas y termina formando el anillo del orbe.

| Escena | Cuadros | Se ve | Texto en pantalla | Movimiento | Sonido | Salida |
|---|---|---|---|---|---|---|
| 1 Gancho | 0-291 | Reloj 11:00 de la noche. En cliente se acerca un celular con una página sin chat. En precios y servicios salen dos globos de duda y el cursor recorre la página. En quién aparece un círculo punteado vacío donde iría el chat. En preguntarle la página se apaga | 11:00 de la noche · ¿Precios? · ¿Servicios? · Sin chat | Acercamiento x0.64 a x1 en 30 cuadros con la curva de cámara. Globos en 10 cuadros con ease.out | Un tono por duda, clic y tono de error | El hilo sale del celular |
| 2 Contraste | 291-491 | Dos celulares. El izquierdo, Sin agente, es la página apagada y cae en otra opción. El derecho, Con agente, pasa al centro. La pregunta sale en pregunta y la respuesta en contesta | Sin agente · Con agente · ¿Qué servicios tienen y cuánto cuestan? · Con gusto, le comparto servicios y precios. | Entran con 5 cuadros de diferencia. El izquierdo cae en 16 cuadros, ease.in | Golpe suave y dos burbujas | La cámara entra al celular derecho |
| 3 Tres negocios | 491-984 | Un navegador fijo con el mismo chat. La página cambia en consultorio, cafetería, gimnasio. Al final, una pregunta sin dato | Consultorio · Limpieza dental, 800 pesos. Cafetería · Abrimos a las 7:00. Gimnasio · Inscripción, 300 pesos. No tengo ese dato. Le comparto el contacto. · Ejemplos ficticios | La página se dibuja en contorno en 6 cuadros y se rellena después. Respuesta por grupos cada 10 cuadros | Cambio suave por negocio, burbuja por respuesta | Todo se encoge al orbe en 14 cuadros |
| 4 Revelado | 984-1285 | El orbe en grande, el nombre y dos tarjetas | crea-agente-web · Skill para Claude Code · Ya tengo sitio · Aún no tengo | El hilo se cierra como anillo. Nombre con máscara en 22. Tarjetas de 10 cuadros cada 5, con desenfoque | Impacto suave, dos golpes cortos | La cámara baja a la terminal |
| 5 Montaje | 1285-1704 | Terminal que escribe la frase de arranque. Lista de 8 fases con una sola encendida y barra de avance. Botón Publicar que espera el sí | ponle un agente de chat a mi sitio · Las 8 fases · No necesitas saber programar · ¿Publico? Sí | Tecleo a 16 caracteres por segundo. Cada fase enciende en 4 cuadros con su palabra. Cursor con clic a 0.92 en 6 | Teclas, interruptor por fase, clic | El hilo sale del botón |
| 6 Protección y costo | 1704-2037 | El hilo recorre 3 tarjetas y las enciende. Después, la cifra en grande | Filtro anti-bots · 10 mensajes por minuto · Tope diario · ≈ 3 USD por 1,000 conversaciones | Punto lineal y tarjeta en 4 cuadros. La cifra sube en 18, ease.out | Tres tonos cortos, golpe en la cifra | La cifra sube y se apaga en 5 |
| 7 Modelo | 2037-2451 | Dos tarjetas, Haiku encendida primero y Sonnet después. Abajo, la llave enmascarada y los dos requisitos | Haiku · Para empezar. Sonnet · Respuestas más elaboradas. Tu propia llave, asteriscos · Saldo desde 5 USD · Plan de pago de Claude | Tarjetas en 10 cuadros cada 5. El foco cambia en 4 | Interruptor por tarjeta | Las tarjetas bajan y el hilo vuelve al centro |
| 8 Cierre | 2451-2871 | Orbe, nombre, enlace y firma del reto. En la pregunta, el chat abre un campo para comentar. Los últimos 66 cuadros quedan quietos | crea-agente-web · Enlace en la bio · Hecho con código · Reto de Todo de IA · ¿Qué te preguntan más tus clientes? | Cascada de titular, etiqueta y tarjeta en 33 cuadros, como la referencia 1 | Impacto suave, burbuja final | Queda quieto |

## Supuestos

- Sin logos de Claude, GitHub, Instagram ni Todo de IA. Solo sus nombres como texto.
- Precios y horarios de los tres negocios son inventados y se marcan como ejemplos ficticios en pantalla.
- La respuesta del agente habla de usted, igual que el producto.

## Mundo 3D de fondo

Canvas 2D con cámara en perspectiva propia, calculado por cuadro con `useCurrentFrame()`. Cambia por tramos con 12 cuadros de cruce.

| Escenas | Tramo | Qué pasa |
|---|---|---|
| 1 y 2 | Pasillo de sitios sin atender | Páginas en wireframe apagadas. En Con un agente, una onda las enciende con su chat |
| 3 | Ciudad de sitios | Las páginas toman el color de cada negocio |
| 4 | Nube de sitios conectados | Cada página se une con su vecina. Onda en crea-agente-web |
| 5 | El agente se construye | El agente se arma en wireframe, una pieza por fase. Aro de luz al publicar |
| 6 y 7 | Nube quieta | Movimiento lento detrás de las tarjetas |
| 8 | Nube con onda final | La cámara cruza la nube |

## Dos versiones

Mismo guion, tiempos y movimiento. `herramientas/tema.py brasa` crea la versión Brasa cambiando solo colores y comprueba que nada más cambió.

| Uso | Mundo | Brasa |
|---|---|---|
| Fondo | #060A14 | #0E0513 |
| Acento | #4FC3CF | #FFB52E |
| Burbujas | #2367A3 | #D81E66 |
| Morado de marca | #5B2E86 | #7A1FA2 |
| Líneas violeta | #A78BFA | #FF5C8A |
| En línea | #34D399 | #3DF0A8 |

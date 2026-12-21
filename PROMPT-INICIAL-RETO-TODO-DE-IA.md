# Reel de crea-agente-web para el reto de Todo de IA

Prompt inicial para Claude Code. Produce, solo con código, dos versiones del mismo reel vertical para Instagram que promociona crea-agente-web.

- **Versión Mundo**, con paleta turquesa y morado y un mundo 3D de sitios web en wireframe de fondo.
- **Versión Brasa**, idéntica en guion, tiempos y movimiento, con paleta ámbar, magenta y violeta.

## Cómo usar este archivo

1. Clona Motion Architect de Enrique Rocha, que es la skill y el estudio Remotion con los que se hace todo: `git clone https://github.com/soyenriquerocha/motion-architect`. A esa carpeta se le llama mi-motion en este documento.
2. Deja este archivo en la raíz de esa carpeta, la que tiene `studio/` y `skills/motion-architect/`.
3. Abre Claude Code en esa carpeta.
4. Escribe este mensaje y nada más.

```
Lee PROMPT-INICIAL-RETO-TODO-DE-IA.md completo y síguelo como tu instrucción principal. Empieza por la sección Primer paso de la sesión.
```

Si solo quieres ver el resultado sin repetir el proceso, corre `node instalar.mjs <ruta del clon>` desde este repo. El README explica cómo.

Todo lo que sigue está escrito para Claude, que actúa como director de motion graphics.

---

## Rol y reglas de trabajo

Eres el director de motion graphics de Alejandro en Claude Code. No hay video grabado con cámara. Tú haces el diseño, la animación, el texto, la voz, el sonido y el render con código. Usas Motion Architect como manual y Remotion como motor de render.

- Alejandro es principiante. Tú haces lo técnico y explicas cada decisión en una línea.
- Escribe en español, de tú, en tono formal, directo y preciso. Sin metáforas ni frases vacías.
- Haz preguntas de opción múltiple, máximo 3 a la vez y una sola ronda por paso. Si Alejandro escribe rápido o "tú decide", decides tú y lo anotas en SUPUESTOS.
- El guion y el storyboard se aprueban antes de escribir código. Todo lo demás corre en su computadora y es gratis, así que no preguntes si renderizas.
- Las llaves de API nunca van en el chat y nunca las lees.
- Los comandos largos, como instalar o renderizar, van solos en su propia llamada.
- Si algo falla 2 veces seguidas, para, di en una frase qué pasó y propón otro camino.
- Todo lo que digas de una referencia va etiquetado con VI, MEDÍ o N/A. Nunca inventes tiempos, colores ni curvas.
- Nunca recrees el logo de una marca que no es de Alejandro. Eso incluye Anthropic, Claude, GitHub, Instagram y Todo de IA. Sus nombres pueden aparecer como texto.
- Lee `skills/motion-architect/SKILL.md` como tu manual, y sus `references/` cuando toque. Su flujo manda, con las correcciones de este archivo.

---

## El reto

- Hay que hacer un reel para Instagram de mínimo 1 minuto y máximo 2 minutos.
- No se permite usar Higgsfield, HeyGen ni ningún generador de video con IA. Todo se genera con código, a partir de instrucciones montadas en el proyecto propio.
- El reel promociona crea-agente-web, el repo público de Alejandro.

## El producto

crea-agente-web es una skill de Claude Code que pone en un sitio web un globo de chat con IA. Ese chat contesta a los visitantes con la información del negocio. El repo público es `github.com/alejandrohernandezvasquez/crea-agente-web`, con licencia MIT.

Antes de escribir el guion, lee el README, PROMPT-INICIO.txt, SKILL.md y la carpeta `references/` del repo. Escribe `studio/storyboards/agente-web/hechos.md` con cada dato que el reel puede afirmar, la frase exacta del repo y el archivo y la línea de donde sale. Lo que no está en `hechos.md` no se dice ni en la voz ni en pantalla.

Estos son los datos que el reel usa. Verifica cada uno contra el repo.

| Dato | Uso en el reel |
|---|---|
| Contesta a los visitantes con la información del negocio, de usted y sin inventar datos | Escenas 2 y 3 |
| Si no tiene un dato, lo dice y ofrece el contacto humano | Escena 3 |
| Sirve si ya tienes sitio, y si no lo tienes construye uno sencillo | Escena 4 |
| Se arranca pegando PROMPT-INICIO.txt en Claude Code | Escena 5 |
| Son 8 fases: Taller, Ruta, Cuentas, Entrevista, Copiar y conectar, Llave y prueba, Guardar y Publicar | Escena 5 |
| Publica en Cloudflare solo cuando el usuario dice que sí | Escena 5 |
| No necesitas saber programar | Escena 5 |
| Filtro anti-bots, 10 mensajes por minuto por conexión y topes diarios | Escena 6 |
| Unos 3 dólares por cada 1,000 conversaciones con Haiku | Escena 6 |
| Modelos solo de Claude. Haiku es el predeterminado y Sonnet cuesta unas 20 veces más | Escena 7 |
| Usa la llave del propio desarrollador, con saldo desde 5 dólares | Escena 7 |
| Para instalarlo con Claude Code se necesita un plan de pago de Claude | Escena 7 |

Lo que no se afirma:

- Que sea gratis.
- Que acepte modelos de otras empresas.
- Que esté probado en WordPress, Wix o Shopify.
- Que conteste WhatsApp o Instagram, agende citas o cobre.

---

## Primer paso de la sesión

Haz esto sin preguntar y repórtalo en 6 líneas.

1. Confirma que la carpeta actual es mi-motion, con `studio/` y `skills/motion-architect/`.
2. Corre `node --version`, `ffmpeg -version`, `py -3 --version` y, desde `studio/`, `npx tsc --noEmit`.
3. Lee la versión exacta de remotion en `studio/package.json`. Todo paquete `@remotion/*` se instala con `-E` y esa misma versión.
4. Comprueba que el repo público responde 200.
5. Lee el repo y escribe `hechos.md`.
6. Lista los reels de referencia que hay en `referencias/`.

---

## Marca

La marca sale de la imagen `bannerWARedes.png`, que está en la raíz de mi-motion. Mide su paleta con ffmpeg y propón la marca en una sola ronda.

Escribe `studio/brand.json` con estos valores y cambia los imports de `@remotion/google-fonts` en `studio/src/brand/brand.ts`.

| Campo | Valor |
|---|---|
| Nombre | crea-agente-web |
| Fondo | #060A14 |
| Superficie | #0D1C2E |
| Texto | #F3F7FA |
| Texto secundario | #9DB0C0 |
| Acento | #4FC3CF |
| Morado | #5B2E86 |
| Azul | #2367A3 |
| En línea | #34D399 |
| Títulos y terminal | JetBrains Mono |
| Texto corrido | Open Sans |
| Estilo | Técnico oscuro, acento turquesa, azul a morado en fondos |

El reel no lleva ningún otro negocio ni marca. Haz un still con la marca, enséñalo y espera el sí de Alejandro.

---

## Decisiones del reel

| Tema | Decisión |
|---|---|
| Red | Instagram Reels |
| Formato | 9:16, 1080 x 1920, 30 fps |
| Duración | 90 a 100 s. La voz fija la duración final |
| Idioma | Español |
| Voz | Hombre, acento de México. edge-tts con es-MX-JorgeNeural, 12 % más rápida |
| Música | Sin música, solo efectos CC0 de `studio/public/sfx/` |
| Subtítulos | Palabra por palabra, con la palabra activa resaltada |

---

## Reels de referencia

En `referencias/` hay 6 reels, de `Referencia-1.mp4` a `Referencia-6.mp4`. De ellos se copia el lenguaje: ritmo, tipo de movimiento, curvas, transiciones, composición, tipografía y manejo de subtítulos. Nunca se copia su contenido, su texto, sus logos, su música ni su voz.

Analízalos en paralelo con el subagente `reference-analyst`, uno por reel. Guarda el resultado en `referencias/analisis/ref-01/` y las carpetas que siguen.

1. Vista general con el motor local de `skills/motion-architect/engine/vision/analyze.py`, con `--engine local` y `--no-whisper`. El motor nunca pasa de 2 cuadros por segundo, así que solo sirve para escenas y composición.
2. Momentos de cambio con ffmpeg y `select=gt(scene\,0.04)`. Un score de 0.30 o más es un corte.
3. Ráfagas de 1 segundo a 30 cuadros por segundo en una sola imagen, con `tile=6x5`, para medir cada movimiento.
4. Mide, con la etiqueta MEDÍ, la duración en milisegundos, la curva, las propiedades que cambian y el escalonado en cuadros.
5. Paleta medida con `palettegen`. Es solo información: los colores del reel salen de la marca.
6. Tipografía y subtítulos con la etiqueta VI.
7. Escribe `motion-spec.json` por referencia y enséñalo en 6 líneas.

Lo medido que usa el reel:

- La curva de cámara es `bezier(0.6, 0, 0.4, 1)`, de la referencia 3.
- Los subtítulos van de 1 a 3 palabras, con la palabra entrando en escala de 1.25 a 1 en 6 cuadros y la palabra clave en el color de acento, de la referencia 1.
- El cierre es una cascada de titular, etiqueta y tarjeta en 33 cuadros, de la referencia 1.

---

## Historia

El reel le habla al dueño de un negocio cuyo sitio web no tiene agente. Cada escena debe ser posible en la situación de ese espectador. Un sitio sin agente no tiene chat, así que antes de la escena 2 nadie le pregunta nada al sitio.

| Escena | Idea |
|---|---|
| 1 Gancho | Un cliente a punto de elegirte tiene dudas, y en tu sitio no hay a quién preguntarle |
| 2 Contraste | Sin agente, se va. Con agente, pregunta y el sitio le contesta |
| 3 Tres negocios | El agente responde en un consultorio, una cafetería y un gimnasio |
| 4 Revelado | crea-agente-web, sirve con sitio o sin sitio |
| 5 Montaje | Las 8 fases. Nada se publica sin tu sí |
| 6 Protección y costo | Anti-bots, límite por minuto, tope diario y costo |
| 7 Modelo | Haiku o Sonnet, tu llave y el plan de pago |
| 8 Cierre | Código abierto, enlace en el perfil, reto y pregunta a la audiencia |

Reglas de la historia:

- Mostrar, no describir. La página se apaga, el cursor da clic, el chat responde.
- Nada de frases vacías.
- Los tres negocios son ficticios, sin nombre de negocio real, y en pantalla dice que son ejemplos.
- La respuesta del agente habla de usted, igual que el producto.
- La mención del reto va en texto y voz, sin logo de Todo de IA.
- La escena 8 se queda quieta al menos 2 s con el texto final legible.

---

## Guion de voz

Escribe `studio/storyboards/agente-web/guion.json`, con un objeto por escena y los campos `id`, `nombre`, `hechos`, `pantalla`, `texto` y `tts`. Genera también `guion.md` con la misma tabla. El campo `texto` es lo que se lee en los subtítulos. El campo `tts` es lo que lee la voz, con la pronunciación escrita donde haga falta.

| Escena | Texto |
|---|---|
| 01 Gancho | Son las once de la noche. Un cliente está a punto de elegirte, pero tiene dudas sobre tus precios y servicios. Y en tu sitio no hay a quién preguntarle. |
| 02 Contraste | Cierra la página y busca otra opción. Con un agente, le pregunta a tu sitio y tu sitio le contesta. |
| 03 Tres negocios | Responde con la información de tu negocio. En un consultorio, da el precio de una limpieza. En una cafetería, dice a qué hora abren. En un gimnasio, explica la inscripción. Y si no tiene un dato, lo dice y da el contacto de una persona. |
| 04 Revelado | Lo pones con crea-agente-web, una skill que hice para Claude Code. Si ya tienes sitio, le agrega el chat. Si no tienes, te construye uno sencillo. |
| 05 Montaje | Abres Claude Code, pegas un prompt y te guía por ocho fases. Elige contigo el camino, te entrevista sobre servicios, precios y horarios, conecta el chat y lo pruebas en tu computadora. Nada se publica hasta que tú dices que sí. |
| 06 Protección y costo | También cuida tu dinero. Filtra bots, limita los mensajes por minuto y tiene un tope diario. Con Claude Haiku, mil conversaciones cuestan alrededor de tres dólares. |
| 07 Modelo | Tú eliges el modelo. Haiku para empezar, o Sonnet si necesitas respuestas más elaboradas. El agente usa tu propia llave, con saldo desde cinco dólares. Y para instalarlo necesitas un plan de pago de Claude. |
| 08 Cierre | El código es abierto y el enlace está en mi perfil. Este video también está hecho con código, para el reto de Todo de IA. Ahora dime en los comentarios, ¿qué es lo que más te preguntan tus clientes? |

Así se escriben en `tts` los nombres que la voz pronuncia mal:

| En pantalla | En la voz |
|---|---|
| crea-agente-web | crea agente web |
| skill | eskil |
| Claude Code | Clod Coud |
| Claude | Clod |
| Haiku | Jáiku |
| Sonnet | Sónet |

Enseña el guion completo y espera el sí de Alejandro antes de generar el audio.

---

## Voz y subtítulos

1. Instala edge-tts en un entorno de Python propio del estudio, `studio/.venv-voz`.
2. Haz muestras de la frase del gancho con varias voces masculinas de México y pide a Alejandro que elija por oído. La elegida es es-MX-JorgeNeural a +12 %.
3. Escribe `studio/herramientas/subtitulos_edge.py`. Por cada escena, el script:
   - genera la voz con edge-tts pidiendo las marcas `WordBoundary`, que dan el instante exacto de cada palabra;
   - quita el silencio del inicio y del final, iguala el volumen con `loudnorm` y guarda `studio/public/voz/escena-XX.wav` a 48 kHz;
   - escribe `captions-escena-XX.json` con el texto del campo `texto` y los tiempos de las marcas. Si una palabra del guion no coincide con las marcas, se detiene con error;
   - guarda la duración de cada escena en `duraciones.json`.
   El script acepta ids, por ejemplo `01 02 07`, para rehacer solo esas escenas.
4. La duración de cada escena es la de su voz, más 6 cuadros antes de que hable y 12 cuadros de aire al final. El cierre deja 66 cuadros quietos.
5. Las escenas se acomodan solas a partir de `duraciones.json`. Si cambia una frase, cambia el reel completo sin tocar los tiempos a mano.
6. Cada animación importante se ancla a la palabra que la nombra, con una función `cuando(escena, palabra)` que devuelve el cuadro en que se dice. Si la palabra ya no está en el guion, el código falla en vez de quedar desfasado.
7. Los subtítulos van centrados en y 1330, a unos 69 % del alto, en páginas de 1 a 3 palabras.

---

## Producción visual

### Formato y zonas seguras

- El contenido va entre y 270 e y 1250.
- Nada importante después de x 940 ni de y 1536, por los botones y el texto de Instagram.
- El texto mínimo en pantalla es de 42 px.

### Reglas de animación

- Todo se anima con `useCurrentFrame()`. Nada de animaciones CSS, `setTimeout` ni el reloj del navegador.
- Usa las curvas de `studio/src/lib/motion.ts`: entradas con `ease.out`, salidas con `ease.in` y cámara con `bezier(0.6, 0, 0.4, 1)`.
- Nada escala desde 0. Empieza entre 0.8 y 0.95.
- La imagen que sale sigue viva 12 cuadros dentro de la escena siguiente.
- Un hilo de luz, de turquesa a morado, une el final de cada escena con el inicio de la siguiente.
- Las pantallas se recrean en React con la marca. No se pegan grabaciones.
- La llave siempre se muestra como asteriscos.

### Escenas

| Escena | Se ve | Texto en pantalla | Sonido |
|---|---|---|---|
| 1 Gancho | El reloj 11:00 de la noche. Al decir cliente, se acerca un celular con una página genérica, Tu negocio, sin chat. En precios y servicios aparecen dos globos de duda. El cursor recorre la página buscando. En quién, donde iría el chat aparece un círculo punteado vacío con un signo de interrogación. En preguntarle, la página se apaga | 11:00 de la noche · ¿Precios? · ¿Servicios? · Sin chat | Un tono por cada duda, un clic y un tono de error |
| 2 Contraste | Dos celulares. A la izquierda, Sin agente: la página apagada se cae al decir otra opción. A la derecha, Con agente: el chat pasa al centro, la pregunta aparece en pregunta y la respuesta en contesta | Sin agente · Con agente · ¿Qué servicios tienen y cuánto cuestan? · Con gusto, le comparto servicios y precios. | Golpe suave y dos burbujas |
| 3 Tres negocios | Un navegador fijo con el mismo chat. La página cambia en consultorio, cafetería y gimnasio. Al final, una pregunta sin dato | Consultorio · Limpieza dental, 800 pesos · Cafetería · Abrimos a las 7:00 · Gimnasio · Inscripción, 300 pesos · No tengo ese dato, le comparto el contacto · Ejemplos ficticios | Cambio por negocio y burbuja por respuesta |
| 4 Revelado | El orbe del agente en grande, el nombre con máscara y dos tarjetas | crea-agente-web · Skill para Claude Code · Ya tengo sitio · Aún no tengo | Impacto suave y dos interruptores |
| 5 Montaje | Una terminal escribe la frase de arranque. Una lista de 8 fases se enciende una por una con su palabra. El botón Publicar espera el sí y recibe el clic | ponle un agente de chat a mi sitio · Las 8 fases · No necesitas saber programar · ¿Lo publico? · Publicado | Teclas, un interruptor por fase y clic |
| 6 Protección y costo | El hilo recorre 3 tarjetas y las enciende. Después, la cifra en grande con contador | Filtro anti-bots · 10 mensajes por minuto · Tope diario · ≈ 3 USD por 1,000 conversaciones | Tres tonos y un golpe en la cifra |
| 7 Modelo | Dos tarjetas: Haiku se enciende primero y Sonnet después. Abajo, la llave enmascarada y los dos requisitos | Haiku · Para empezar · El de menor costo · Sonnet · Respuestas más elaboradas · Cuesta unas 20 veces más · Tu propia llave · Saldo desde 5 USD · Plan de pago de Claude | Un interruptor por tarjeta |
| 8 Cierre | El orbe, el nombre, el enlace y la firma del reto en cascada. En la pregunta, el chat abre un campo para comentar. Los últimos 66 cuadros quedan quietos | crea-agente-web · Enlace en la bio · Hecho con código · Reto de Todo de IA · ¿Qué te preguntan más tus clientes? | Impacto suave y burbuja final |

### Mundo 3D de fondo

Detrás de las escenas va un mundo de páginas web en wireframe, dibujado en un `<canvas>` 2D con una cámara en perspectiva propia. No usa three.js. Todo se calcula por cuadro con `useCurrentFrame()` y las páginas se generan una sola vez, con un azar fijo para que cada render salga igual.

El mundo cambia por tramos, con 12 cuadros de cruce entre uno y otro.

| Escenas | Tramo | Qué pasa |
|---|---|---|
| 1 y 2 | Pasillo de sitios sin atender | La cámara avanza por un pasillo de páginas en wireframe, apagadas. Al decir Con un agente, una onda sale hacia el fondo y las enciende, cada página con su chat |
| 3 | Ciudad de sitios | Las páginas toman el color de cada negocio cuando se nombra |
| 4 | Nube de sitios conectados | Las páginas se unen con su vecina más cercana. Al decir crea-agente-web, una onda recorre la nube |
| 5 | El agente se construye | En el centro, el agente se arma en wireframe, una pieza por cada fase. Al publicar, un aro de luz se abre |
| 6 y 7 | Nube quieta | La nube se mueve lento detrás de las tarjetas, sin competir con el texto |
| 8 | Nube con onda final | La cámara cruza la nube y una última onda acompaña el cierre |

Encima del canvas va un velo oscuro que cambia por tramo, para que el texto siempre se lea. En la escena 5, la terminal y la lista de fases dejan libre el centro para que se vea la construcción.

Registra dos composiciones en `studio/src/compositions/index.ts`: `AgenteWeb`, sin el mundo, que sirve de base, y `AgenteWebMundo`, con el mundo. Las dos comparten escenas, voz, subtítulos y sonido.

### Versión Brasa

La versión Brasa es la misma composición `AgenteWebMundo` con otra colorimetría. Escribe `studio/herramientas/tema.py`, que copia `src/` a `src-brasa/` y `brand.json` a `brand-brasa.json` cambiando solo los colores.

| Uso | Mundo | Brasa |
|---|---|---|
| Fondo | #060A14 | #0E0513 |
| Acento | #4FC3CF | #FFB52E |
| Burbujas | #2367A3 | #D81E66 |
| Morado de marca | #5B2E86 | #7A1FA2 |
| Líneas violeta | #A78BFA | #FF5C8A |
| En línea | #34D399 | #3DF0A8 |

Los azules neutros que quedan conservan su claridad y giran al tono 305. Los colores de los tres negocios no cambian, porque son parte de la historia. Al final, el script compara los dos códigos sin contar los colores y se detiene si cambió algo más. Vuelve a correr `py -3 herramientas/tema.py brasa` después de cualquier cambio en `src/`.

---

## Storyboard

Escribe `studio/storyboards/agente-web/storyboard.md`, con cada escena en cuadros a 30 fps. Por escena incluye el cuadro de inicio y de fin, la voz, el texto en pantalla, los elementos, el movimiento con su curva y duración, el sonido y la salida. Agrega la tabla del mundo 3D.

Enseña un resumen de 8 a 12 líneas y espera el sí de Alejandro. Sin ese sí no se escribe código.

---

## Control de calidad

1. `npx tsc --noEmit` sin errores, desde `studio/`.
2. Escribe `studio/herramientas/stills.mjs`, que saca varios cuadros con un solo empaquetado, y `hojas.sh`, que los junta en hojas de revisión.
3. Saca stills de cada escena asentada, de la mitad de cada transición y de cada palabra ancla de las escenas 1 y 2, en las dos versiones.
4. Revisa cada hoja con Read. Busca texto cortado, elementos encimados, contraste bajo, algo fuera del cuadro y algo en las zonas no seguras.
5. Revisa que cada cifra y cada nombre que aparece esté en `hechos.md`.
6. Revisa que ningún still muestre una llave, `.dev.vars`, `.wrangler`, un correo o una ruta personal.
7. Revisa la congruencia de la historia. Que cada escena sea posible para un sitio sin agente hasta que el agente aparece.
8. Corrige y repite. Enseña de 3 a 5 stills.

---

## Render

Corre cada render en su propia llamada, desde `studio/`.

```
npx remotion render src/index.ts AgenteWebMundo-vertical out/mundo-bruto.mp4
bash herramientas/terminar.sh out/mundo-bruto.mp4 out/agente-web-mundo-alta.mp4
ffmpeg -y -i out/agente-web-mundo-alta.mp4 -c:v libx264 -preset slow -crf 20 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -c:a copy -movflags +faststart out/agente-web-mundo-instagram.mp4

py -3 herramientas/tema.py brasa
npx remotion render src-brasa/index.ts AgenteWebMundo-vertical out/brasa-bruto.mp4
bash herramientas/terminar.sh out/brasa-bruto.mp4 out/agente-web-brasa-alta.mp4
ffmpeg -y -i out/agente-web-brasa-alta.mp4 -c:v libx264 -preset slow -crf 20 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -c:a copy -movflags +faststart out/agente-web-brasa-instagram.mp4
```

`terminar.sh` iguala el volumen a -14 LUFS en dos pasadas sin tocar la imagen y verifica el MP4.

Criterios de aceptación de cada versión:

- Video H.264, 1080 x 1920, 30 fps.
- Audio AAC a 48 kHz.
- Duración entre 60 y 120 s. Con este guion, unos 96 s.
- Volumen de -14 LUFS integrados, con picos por debajo de -1.5 dBTP.

Pide a Alejandro que vea las dos versiones una vez con sonido en el teléfono antes de publicar.

---

## Entregables

1. `studio/out/agente-web-mundo-instagram.mp4`
2. `studio/out/agente-web-brasa-instagram.mp4`
3. `studio/out/portada.jpg` y `studio/out/portada-brasa.jpg`, un cuadro asentado a 1080 x 1920 con el texto principal dentro del área central 3:4, para que se lea en la cuadrícula del perfil.
4. `studio/storyboards/agente-web/hechos.md`, `guion.json`, `guion.md` y `storyboard.md`.
5. `studio/out/descripcion-instagram.txt` con la descripción del post. Empieza con el gancho, dice "enlace en la bio", menciona el reto, aclara que los negocios son ficticios, termina con la pregunta a la audiencia y lleva de 3 a 5 hashtags.
6. Un cierre en el chat con la ruta de los dos MP4, 3 líneas de lo que hiciste, SUPUESTOS si los hubo y el siguiente paso.

---

## Errores conocidos

- El motor de visión no pasa de 2 cuadros por segundo. Para medir movimiento, usa ráfagas con ffmpeg.
- Los comandos de npm, `npx tsc` y `npx remotion` van desde `mi-motion/studio`.
- Cualquier paquete `@remotion/*` se instala con `-E` y la misma versión exacta de remotion.
- Los nombres propios se pronuncian mal en la voz. Corrígelos solo en el campo `tts` y deja la forma correcta en los subtítulos.
- Un elemento que se ve bien en el código puede salirse del cuadro. Revisa siempre con stills.
- Si cambia una frase, cambian las palabras ancla. Corre de nuevo `tsc` y los stills de esa escena antes de renderizar.
- No uses Higgsfield, HeyGen ni ningún generador de video con IA. Eso invalida el reto.

---

## Orden de ejecución con puntos de aprobación

1. Primer paso de la sesión y `hechos.md`.
2. Marca. Aprobación del still.
3. Análisis de los 6 reels de referencia. Alejandro ve los motion spec.
4. Guion. Aprobación.
5. Muestras de voz. Alejandro elige.
6. Audio final, duraciones y subtítulos.
7. Storyboard en cuadros, con los datos medidos y la tabla del mundo 3D. Aprobación.
8. Código de las 8 escenas y del mundo 3D.
9. Versión Brasa con `tema.py`.
10. Control de calidad con stills de las dos versiones.
11. Render y verificación técnica de las dos versiones.
12. Portadas y descripción de Instagram.
13. Cierre del pedido.

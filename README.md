# reel-crea-agente-web

![Qué contiene el repo](docs/contenido-del-repo.png)

Reel vertical para Instagram hecho solo con código, para el reto **Replica una edición con Claude** de todo de IA. Promociona [crea-agente-web](https://github.com/alejandrohernandezvasquez/crea-agente-web), una skill de Claude Code que pone en un sitio web un chat con IA que contesta con la información del negocio.

Todo se hizo con **Claude Code** y **[Motion Architect](https://github.com/soyenriquerocha/motion-architect) de Enrique Rocha**. Motion Architect es la skill y el estudio Remotion que hicieron posible el reel. No se grabó video con cámara ni se usó ningún generador de video con IA.

## Versión 2, con música

Enrique Rocha amplió la fecha del reto al 25 de diciembre y con ese tiempo el reel recibió una mejora: música original, más sonidos y efectos visuales en los momentos clave. El guion, la voz, los tiempos y los colores son los mismos.

| Mundo | Brasa, la versión que se presenta |
|---|---|
| [Descargar Mundo v2](https://github.com/alejandrohernandezvasquez/reel-crea-agente-web/releases/download/v2.0/reel-crea-agente-web-mundo-v2.mp4) | [Descargar Brasa v2](https://github.com/alejandrohernandezvasquez/reel-crea-agente-web/releases/download/v2.0/reel-crea-agente-web-brasa-v2.mp4) |

- **Prompt de mejora.** [`PROMPT-MEJORA-V2.txt`](PROMPT-MEJORA-V2.txt) es la instrucción completa. Se usa después del prompt inicial.
- **Música.** [`musica.py`](reel/herramientas/musica.py) la compone con Python y numpy, sin pistas de terceros. Lee la voz para que cada cambio de escena caiga en un golpe.
- **Efectos.** [`Destellos.tsx`](reel/src/compositions/agente-web/Destellos.tsx) tiene las chispas, los aros, los barridos de luz y el latido del fondo. El detalle está en [`storyboard-v2.md`](reel/storyboards/agente-web/storyboard-v2.md).

La versión 1 sigue completa en este repo y en el [Release v1.0](https://github.com/alejandrohernandezvasquez/reel-crea-agente-web/releases/tag/v1.0). Lo que sigue la describe.

## Las dos versiones

Se trabajaron dos versiones con el mismo guion, voz, tiempos y movimiento. Solo cambia la colorimetría.

| Mundo | Brasa, la primera entrega |
|---|---|
| <a href="https://github.com/alejandrohernandezvasquez/reel-crea-agente-web/releases/download/v1.0/reel-crea-agente-web-mundo.mp4"><img src="docs/portada-mundo.jpg" width="300" alt="Portada de la versión Mundo"></a> | <a href="https://github.com/alejandrohernandezvasquez/reel-crea-agente-web/releases/download/v1.0/reel-crea-agente-web-brasa.mp4"><img src="docs/portada-brasa.jpg" width="300" alt="Portada de la versión Brasa"></a> |
| [Descargar el video Mundo](https://github.com/alejandrohernandezvasquez/reel-crea-agente-web/releases/download/v1.0/reel-crea-agente-web-mundo.mp4) (MP4, 75 MB) | [Descargar el video Brasa](https://github.com/alejandrohernandezvasquez/reel-crea-agente-web/releases/download/v1.0/reel-crea-agente-web-brasa.mp4) (MP4, 81 MB) |
| Turquesa y morado, los colores de la marca crea-agente-web | Ámbar, magenta y violeta |

| Uso | Mundo | Brasa |
|---|---|---|
| Fondo | `#060A14` | `#0E0513` |
| Acento | `#4FC3CF` | `#FFB52E` |
| Burbujas | `#2367A3` | `#D81E66` |
| Morado de marca | `#5B2E86` | `#7A1FA2` |

El código del reel se escribió una sola vez en la versión Mundo. `reel/herramientas/tema.py brasa` crea la versión Brasa cambiando solo los colores y comprueba que textos, tiempos y movimiento quedan idénticos.

Las dos duran 95.8 s y se exportaron en H.264 a 1080 x 1920, 30 fps, con el audio a -14 LUFS. Los MP4 están en el [Release v1.0](https://github.com/alejandrohernandezvasquez/reel-crea-agente-web/releases/tag/v1.0) y no dentro del repo, para que clonarlo sea ligero. Brasa fue la primera entrega del reto.

## Cómo se hizo

1. **Prompt inicial.** [`PROMPT-INICIAL-RETO-TODO-DE-IA.md`](PROMPT-INICIAL-RETO-TODO-DE-IA.md) es la instrucción que recibe Claude Code, que actúa como director de motion graphics y sigue el flujo de Motion Architect.
2. **Hechos.** Antes de escribir, Claude leyó el repo de crea-agente-web y anotó en [`hechos.md`](reel/storyboards/agente-web/hechos.md) cada dato que el reel puede afirmar, con su fuente. Lo que no está ahí no se dice.
3. **Referencias.** Se analizaron 6 reels de referencia con el motor de visión de Motion Architect y ráfagas de ffmpeg. De ellos se midieron la curva de cámara, el ritmo y el estilo de los subtítulos. La referencia principal, la que se subió como video de ejemplo del reto, es la Referencia 1: de ella salen los subtítulos palabra por palabra y la cascada del cierre. Las otras se usaron para detalles puntuales, como la curva de cámara de la Referencia 3. Los reels de referencia no se incluyen porque son de terceros.
4. **Guion y storyboard.** [`guion.json`](reel/storyboards/agente-web/guion.json) y [`storyboard.md`](reel/storyboards/agente-web/storyboard.md), aprobados antes de escribir código.
5. **Voz y subtítulos.** edge-tts con la voz es-MX-JorgeNeural, 12 % más rápida. [`subtitulos_edge.py`](reel/herramientas/subtitulos_edge.py) guarda el instante exacto de cada palabra, y la voz fija la duración de cada escena.
6. **Animación.** 8 escenas en React con Remotion y un mundo 3D de páginas web en wireframe dibujado en canvas, con su propia cámara en perspectiva.
7. **Control de calidad.** Stills de cada escena y de cada transición antes del render completo.
8. **Corrección de narrativa.** El primer gancho decía que el sitio contestaba solo, pero el reel le habla a quien todavía no tiene agente. Se reescribió para que cada escena sea posible en un sitio sin chat.

## Qué contiene

| Ruta | Qué es |
|---|---|
| `PROMPT-INICIAL-RETO-TODO-DE-IA.md` | El prompt del reto |
| `PROMPT-MEJORA-V2.txt` | El prompt de la versión 2 |
| `instalar.mjs` | Monta el reel sobre un clon de Motion Architect |
| `reel/src/compositions/AgenteWeb.tsx` | Composición del reel, voz, subtítulos y efectos |
| `reel/src/compositions/AgenteWebV2.tsx` | La versión 2, con música, sonidos nuevos y efectos |
| `reel/src/compositions/agente-web/` | Las 8 escenas, el mundo 3D y los tiempos ligados a cada palabra |
| `reel/src/compositions/Portada.tsx` | Portada del reel |
| `reel/src/compositions/ContenidoRepo.tsx` | La imagen de arriba |
| `reel/src/components/Orbe.tsx` | El orbe del agente |
| `reel/brand.json`, `reel/brand-brasa.json` | Marca de cada versión |
| `reel/storyboards/agente-web/` | Hechos, guion y storyboard |
| `reel/herramientas/` | Voz y subtítulos, tema Brasa, stills, hojas de revisión y volumen final |
| `reel/public/voz/` | La voz de cada escena y el tiempo de cada palabra |
| `reel/public/music/`, `reel/public/sfx-v2/` | Música y sonidos de la versión 2, hechos con código |
| `docs/` | Portadas, esta imagen y el texto del post de Instagram |

## Cómo reproducirlo

Necesitas Node 20 o más, Python 3 y FFmpeg.

```bash
git clone https://github.com/soyenriquerocha/motion-architect
git clone https://github.com/alejandrohernandezvasquez/reel-crea-agente-web
node reel-crea-agente-web/instalar.mjs ./motion-architect

cd motion-architect/studio
npm ci
npx tsc --noEmit

# Versión Mundo
npx remotion render src/index.ts AgenteWebMundo-vertical out/mundo-bruto.mp4
bash herramientas/terminar.sh out/mundo-bruto.mp4 out/agente-web-mundo.mp4

# Versión Brasa
python3 herramientas/tema.py brasa
npx remotion render src-brasa/index.ts AgenteWebMundo-vertical out/brasa-bruto.mp4
bash herramientas/terminar.sh out/brasa-bruto.mp4 out/agente-web-brasa.mp4
```

Para la versión 2 cambia `AgenteWebMundo-vertical` por `AgenteWebMundoV2-vertical` en los mismos comandos. La música ya viene incluida. Para componerla otra vez, instala `numpy` y corre `python3 herramientas/musica.py` antes de renderizar.

En Windows usa `py -3` en lugar de `python3`.

`instalar.mjs` copia la carpeta `reel/` en `studio/` y hace solo cuatro cambios al estudio de Motion Architect: registra las composiciones, exporta el Orbe, cambia las dos fuentes de la marca a JetBrains Mono y Open Sans, y sube la librería de TypeScript a ES2023. También reemplaza el `brand.json` de ejemplo por la marca del reel. No modifica la skill ni ningún otro archivo, y se probó sobre un clon limpio de Motion Architect.

Para volver a generar la voz después de cambiar el guion, instala `edge-tts` y `numpy` en Python y corre `python3 herramientas/subtitulos_edge.py 01 02` desde `studio/`, con los ids de las escenas que cambiaron.

## Créditos

- **[Motion Architect](https://github.com/soyenriquerocha/motion-architect) de Enrique Rocha**, con licencia MIT. Es la skill de Claude Code, el manual de motion graphics, el estudio Remotion, el motor de análisis de referencias y la biblioteca de efectos de sonido con los que se hizo este reel. Este repo no lo copia ni lo modifica, se instala sobre el original.
- **[Remotion](https://www.remotion.dev)**, el motor de render.
- **edge-tts**, la voz es-MX-JorgeNeural.
- **Efectos de sonido CC0**, incluidos en Motion Architect.
- **Claude Code**, que escribió el código siguiendo el prompt.
- Guion, dirección y crea-agente-web por Alejandro Hernández.

Los consultorios, cafeterías y gimnasios que aparecen en el reel son ejemplos ficticios.

## Licencia

Los archivos de este repo tienen licencia MIT, como se indica en [LICENSE](LICENSE). Motion Architect conserva su propia licencia MIT y su copyright.

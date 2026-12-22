// SPDX-License-Identifier: MIT
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Fondo, Hilo, Subtitulos } from "./agente-web/comun";
import { Contraste, Gancho, Negocios, Revelado } from "./agente-web/Escenas1a4";
import { Cierre, CLIC_PUBLICAR, ESCUDOS, FASES, Modelo, Montaje, Proteccion } from "./agente-web/Escenas5a8";
import { MontajeConstruccion } from "./agente-web/MontajeConstruccion";
import { Mundo } from "./agente-web/Mundo";
import { AGENTE_WEB_DURATION, cuando, ENTRADA, ESCENAS, SALIDA } from "./agente-web/tiempos";

export { AGENTE_WEB_DURATION };

const VISTAS = [Gancho, Contraste, Negocios, Revelado, Montaje, Proteccion, Modelo, Cierre];
export const VISTAS_MUNDO = VISTAS.map((v) => (v === Montaje ? MontajeConstruccion : v));

// Cada trazo sale de donde termina una escena y llega a donde empieza la otra.
export const HILOS = [
  "M760 640 C980 800 900 300 540 320 S120 420 300 700",
  "M540 620 C980 700 980 300 620 280 S120 300 140 700",
  "M540 1240 C60 1180 40 307 540 307 a193 193 0 0 1 0 386 a193 193 0 0 1 0 -386",
  "M750 500 C980 620 900 900 540 840 S100 500 150 290",
  "M580 870 C900 1000 1000 560 700 420 S165 180 165 320",
  "M540 960 C960 900 980 420 700 330 S160 240 150 480",
  "M540 1180 C40 1140 60 274 540 274 a138 138 0 0 1 0 276 a138 138 0 0 1 0 -276",
];

export type Efecto = [escena: number, cuadro: number, archivo: string, volumen: number];
export const tecla = (i: number) => `keyboard/keypress-${String(1 + ((i * 7) % 32)).padStart(3, "0")}.wav`;

export const EFECTOS: Efecto[] = [
  [1, cuando(1, "precios"), "interface/select_008.ogg", 0.3],
  [1, cuando(1, "servicios"), "interface/select_008.ogg", 0.3],
  [1, cuando(1, "servicios") + 4, "ui/click1.ogg", 0.35],
  [1, cuando(1, "quién") - 4, "interface/error_005.ogg", 0.3],
  [2, cuando(2, "otra") + 12, "impact/impactSoft_heavy_001.ogg", 0.45],
  [2, cuando(2, "pregunta"), "interface/drop_001.ogg", 0.3],
  [2, cuando(2, "contesta") - 6, "interface/drop_002.ogg", 0.3],
  ...["consultorio", "cafetería", "gimnasio"].map((p): Efecto => [3, cuando(3, p) - 8, "casino/card-slide-3.ogg", 0.4]),
  ...["da", "dice", "explica", "lo"].map((p): Efecto => [3, cuando(3, p), "interface/drop_001.ogg", 0.28]),
  [4, 6, "impact/impactSoft_medium_001.ogg", 0.45],
  [4, cuando(4, "Si"), "ui/switch2.ogg", 0.3],
  [4, cuando(4, "Si", 2), "ui/switch2.ogg", 0.3],
  ...Array.from({ length: 16 }, (_, i): Efecto => [5, 14 + i * 4, tecla(i + 3), 0.28]),
  ...FASES.map(([, en]): Efecto => [5, en, "ui/switch7.ogg", 0.25]),
  [5, CLIC_PUBLICAR, "ui/mouseclick1.ogg", 0.6],
  ...ESCUDOS.map((e): Efecto => [6, e[2], "interface/select_008.ogg", 0.28]),
  [6, cuando(6, "tres"), "impact/impactSoft_heavy_002.ogg", 0.5],
  [7, cuando(7, "Haiku"), "ui/switch2.ogg", 0.3],
  [7, cuando(7, "Sonnet"), "ui/switch2.ogg", 0.3],
  [7, cuando(7, "llave"), "interface/select_008.ogg", 0.25],
  [8, 6, "impact/impactSoft_medium_001.ogg", 0.45],
  [8, cuando(8, "enlace"), "interface/drop_002.ogg", 0.28],
  [8, cuando(8, "comentarios"), "interface/bong_001.ogg", 0.35],
];

const Reel: React.FC<{ mundo?: boolean }> = ({ mundo = false }) => (
  <AbsoluteFill>
    <Fondo />
    {mundo ? <Mundo /> : null}
    {(mundo ? VISTAS_MUNDO : VISTAS).map((Vista, i) => (
      <Sequence key={i} name={`Escena ${i + 1}`} from={ESCENAS[i].inicio} durationInFrames={ESCENAS[i].largo + (i < VISTAS.length - 1 ? SALIDA : 0)}>
        <Vista />
      </Sequence>
    ))}
    {HILOS.map((d, i) => (
      <Hilo key={i} d={d} de={ESCENAS[i + 1].inicio - 9} dur={i === 2 || i === 6 ? 34 : 24} />
    ))}
    {ESCENAS.map((e, i) => (
      <Sequence key={i} name={`Voz ${i + 1}`} from={e.inicio} durationInFrames={e.largo}>
        <Subtitulos n={i + 1} />
        <Sequence from={ENTRADA} layout="none">
          <Audio src={staticFile(`voz/escena-0${i + 1}.wav`)} />
        </Sequence>
      </Sequence>
    ))}
    {EFECTOS.map(([n, cuadro, archivo, volumen], i) => (
      <Sequence key={i} name={archivo} from={ESCENAS[n - 1].inicio + cuadro} durationInFrames={60} layout="none">
        <Audio src={staticFile(`sfx/${archivo}`)} volume={volumen} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const AgenteWeb: React.FC = () => <Reel />;
/** Segunda versión: mundo de sitios en wireframe y el agente construyéndose de fondo. */
export const AgenteWebMundo: React.FC = () => <Reel mundo />;

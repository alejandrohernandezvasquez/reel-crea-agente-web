// SPDX-License-Identifier: MIT
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { type Efecto, EFECTOS, HILOS, tecla, VISTAS_MUNDO } from "./AgenteWeb";
import { Fondo, Hilo, Subtitulos } from "./agente-web/comun";
import { Destellos, Latido, sacude } from "./agente-web/Destellos";
import { CLIC_PUBLICAR, FASES, Proteccion } from "./agente-web/Escenas5a8";
import { Mundo } from "./agente-web/Mundo";
import { AGENTE_WEB_DURATION, cuando, ENTRADA, ESCENAS, SALIDA } from "./agente-web/tiempos";

// Versión 2: la misma historia, voz y tiempos, con música, más sonidos y destellos.
// La música y los sonidos de sfx-v2/ salen de herramientas/musica.py.
export { AGENTE_WEB_DURATION };

const ProteccionConteo: React.FC = () => <Proteccion conteo />;
const VISTAS_V2 = VISTAS_MUNDO.map((v) => (v === Proteccion ? ProteccionConteo : v));

const CREA = cuando(4, "crea-agente-web");
const LLAVE = cuando(7, "usa") + 6;
const MIL = cuando(6, "mil");

/** Tres toques muy bajos mientras el agente escribe. */
const escribe = (hasta: number): Efecto[] => [18, 12, 6].map((d): Efecto => [3, hasta - d, "sfx/interface/click_003.ogg", 0.16]);

const NUEVOS: Efecto[] = [
  // Barridos con el hilo de luz: el más fuerte suena justo en el cambio de escena.
  ...HILOS.map((_, i): Efecto => [i + 2, -12, `sfx-v2/barrido-${1 + (i % 2)}.ogg`, 0.22]),
  [1, cuando(1, "cliente") + 4, "sfx-v2/barrido-corto.ogg", 0.2],
  [1, cuando(1, "preguntarle"), "sfx-v2/apagado.ogg", 0.32],
  [2, cuando(2, "Con") - 25, "sfx-v2/subida.ogg", 0.14],
  [2, cuando(2, "Con") + 2, "sfx-v2/brillo.ogg", 0.2],
  ...["da", "dice", "explica", "lo"].flatMap((p) => escribe(cuando(3, p))),
  [4, CREA - 25, "sfx-v2/subida.ogg", 0.16],
  [4, CREA + 2, "sfx-v2/brillo-largo.ogg", 0.24],
  ...FASES.slice(0, 7).map(([, en], i): Efecto => [5, en, `sfx/impact/impactSoft_medium_00${i % 5}.ogg`, 0.24]),
  [5, CLIC_PUBLICAR - 27, "sfx-v2/subida.ogg", 0.16],
  [5, CLIC_PUBLICAR + 4, "sfx-v2/brillo-largo.ogg", 0.3],
  // El conteo se acelera hasta llegar a 1,000.
  ...[0, 5, 9, 12, 15, 17, 19].map((d): Efecto => [6, MIL + d, "sfx/interface/click_002.ogg", 0.22]),
  [6, cuando(6, "tres") + 3, "sfx-v2/brillo.ogg", 0.2],
  ...Array.from({ length: 8 }, (_, i): Efecto => [7, LLAVE + i * 2, tecla(i + 5), 0.14]).map(([n, c, a, v]): Efecto => [n, c, `sfx/${a}`, v]),
  [7, cuando(7, "saldo"), "sfx/impact/impactSoft_medium_002.ogg", 0.28],
  [7, cuando(7, "plan"), "sfx/impact/impactSoft_medium_002.ogg", 0.28],
  [8, cuando(8, "enlace") + 3, "sfx-v2/brillo.ogg", 0.18],
  [8, cuando(8, "comentarios") + 6, "sfx-v2/brillo.ogg", 0.18],
];
const SONIDOS: Efecto[] = [...EFECTOS.map(([n, c, a, v]): Efecto => [n, c, `sfx/${a}`, v]), ...NUEVOS];

export const AgenteWebMundoV2: React.FC = () => (
  <AbsoluteFill>
    <Fondo />
    {/* Los subtítulos quedan fuera de este bloque para que no se sacudan. */}
    <AbsoluteFill style={{ transform: sacude(useCurrentFrame()) }}>
      <Mundo />
      <Latido />
      {VISTAS_V2.map((Vista, i) => (
        <Sequence key={i} name={`Escena ${i + 1}`} from={ESCENAS[i].inicio} durationInFrames={ESCENAS[i].largo + (i < VISTAS_V2.length - 1 ? SALIDA : 0)}>
          <Vista />
        </Sequence>
      ))}
      {HILOS.map((d, i) => (
        <Hilo key={i} d={d} de={ESCENAS[i + 1].inicio - 9} dur={i === 2 || i === 6 ? 34 : 24} />
      ))}
      <Destellos />
    </AbsoluteFill>
    {ESCENAS.map((e, i) => (
      <Sequence key={i} name={`Voz ${i + 1}`} from={e.inicio} durationInFrames={e.largo}>
        <Subtitulos n={i + 1} />
        <Sequence from={ENTRADA} layout="none">
          <Audio src={staticFile(`voz/escena-0${i + 1}.wav`)} />
        </Sequence>
      </Sequence>
    ))}
    <Audio src={staticFile("music/fondo-v2.ogg")} />
    {SONIDOS.map(([n, cuadro, archivo, volumen], i) => (
      <Sequence key={i} name={archivo} from={ESCENAS[n - 1].inicio + cuadro} durationInFrames={60} layout="none">
        <Audio src={staticFile(archivo)} volume={volumen} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

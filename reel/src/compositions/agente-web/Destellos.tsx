// SPDX-License-Identifier: MIT
import { AbsoluteFill, Easing, interpolate, random, Sequence, useCurrentFrame } from "remotion";
import latidos from "../../../public/music/latidos-v2.json";
import { progress } from "../../lib/motion";
import { C, camara, FIJO, VIOLETA } from "./comun";
import { CLIC_PUBLICAR } from "./Escenas5a8";
import { AGENTE_WEB_DURATION, cuando, ESCENAS, FINAL } from "./tiempos";

// Efectos visuales de la versión 2. Cada uno va anclado a una palabra y dura menos de 1.5 s.
const luz: React.CSSProperties = { pointerEvents: "none", mixBlendMode: "screen" };
const frena = Easing.bezier(0.16, 1, 0.3, 1);

/** Chispas que salen del borde de un círculo, para no tapar el texto del centro. Frenan con el aire y caen un poco. */
const Chispas: React.FC<{ x: number; y: number; en: number; n?: number; fuerza?: number; radio?: number; arriba?: boolean }> = ({
  x,
  y,
  en,
  n = 34,
  fuerza = 1,
  radio = 0,
  arriba = false,
}) => {
  const t = useCurrentFrame() - en;
  if (t < 0 || t > 44) return null;
  const chispas = Array.from({ length: n }, (_, i) => {
    const k = `${x}-${en}-${i}`;
    const vida = 18 + random(`${k}v`) * 25;
    const ang = arriba ? -Math.PI * (0.08 + 0.84 * random(`${k}a`)) : Math.PI * 2 * random(`${k}a`);
    const vel = (12 + 44 * random(`${k}s`) ** 1.6) * fuerza;
    const pos = (q: number): [number, number] => {
      const d = radio + (vel * (1 - Math.exp(-0.11 * q))) / 0.11;
      return [x + Math.cos(ang) * d, y + Math.sin(ang) * d + 0.14 * q * q];
    };
    return { a: pos(Math.max(0, t - 2.6)), b: pos(t), alfa: Math.max(0, 1 - t / vida) ** 1.4, g: 2.5 + 5 * random(`${k}g`), color: [C.accent, "#fff", VIOLETA][i % 3] };
  }).filter((c) => c.alfa > 0.01);
  const trazos = (extra: number, opacidad: number) =>
    chispas.map((c, i) => (
      <line key={i} x1={c.a[0]} y1={c.a[1]} x2={c.b[0]} y2={c.b[1]} stroke={c.color} strokeWidth={c.g * extra} strokeLinecap="round" opacity={c.alfa * opacidad} />
    ));
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, ...luz }}>
      <g style={{ filter: "blur(9px)" }}>{trazos(3.4, 0.7)}</g>
      {trazos(1, 1)}
    </svg>
  );
};

/** Aro de luz que se abre y se adelgaza. */
const Aro: React.FC<{ x: number; y: number; en: number; de: number; a: number; dur?: number }> = ({ x, y, en, de, a, dur = 26 }) => {
  const frame = useCurrentFrame();
  if (frame < en || frame > en + dur) return null;
  const p = progress(frame, en, dur, frena);
  const alfa = 1 - progress(frame, en, dur, Easing.linear);
  const r = de + (a - de) * p;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, ...luz }}>
      <circle cx={x} cy={y} r={r} fill="none" stroke={C.accent} strokeWidth={34 * alfa} opacity={0.5 * alfa} style={{ filter: "blur(14px)" }} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={C.accent} strokeWidth={2 + 6 * alfa} opacity={alfa} />
      <circle cx={x} cy={y} r={r * 0.84} fill="none" stroke={VIOLETA} strokeWidth={1 + 3 * alfa} opacity={0.7 * alfa} />
    </svg>
  );
};

/** Franja de luz que cruza una tarjeta. */
const Barrido: React.FC<{ x: number; y: number; w: number; h: number; en: number; radio?: number; dur?: number; fuerza?: number }> = ({
  x,
  y,
  w,
  h,
  en,
  radio = 28,
  dur = 20,
  fuerza = 0.5,
}) => {
  const frame = useCurrentFrame();
  if (frame < en || frame > en + dur) return null;
  const p = progress(frame, en, dur, camara);
  const ancho = Math.max(180, w * 0.4);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: radio, overflow: "hidden", ...luz }}>
      <div
        style={{
          position: "absolute",
          top: -h * 0.2,
          height: h * 1.4,
          width: ancho,
          left: interpolate(p, [0, 1], [-ancho * 1.5, w + ancho * 0.5]),
          transform: "skewX(-16deg)",
          opacity: fuerza,
          background: `linear-gradient(90deg, transparent 0%, ${C.accent} 38%, #fff 52%, ${C.accent} 62%, transparent 100%)`,
          filter: "blur(12px)",
        }}
      />
    </div>
  );
};

/** Un solo destello suave. Nunca pasa de 35 %. */
const Destello: React.FC<{ x: number; y: number; en: number }> = ({ x, y, en }) => {
  const frame = useCurrentFrame();
  const alfa = interpolate(frame, [en - 2, en + 2, en + 18], [0, 0.35, 0], FIJO);
  return alfa ? <AbsoluteFill style={{ ...luz, opacity: alfa, background: `radial-gradient(circle at ${x}px ${y}px, #fff 0%, ${C.accent} 22%, transparent 68%)` }} /> : null;
};

// El cierre queda quieto: los golpes de los últimos 66 cuadros no mueven la luz.
const GOLPES = (latidos as [number, number][]).filter(([q]) => q < AGENTE_WEB_DURATION - FINAL);

/** El fondo respira con la música. */
export const Latido: React.FC = () => {
  const frame = useCurrentFrame();
  const golpe = GOLPES.findLast(([q]) => frame >= q);
  if (!golpe) return null;
  const alfa = 0.3 * golpe[1] * Math.exp(-(frame - golpe[0]) / 7);
  return (
    <AbsoluteFill
      style={{
        ...luz,
        opacity: alfa,
        background: `radial-gradient(70% 26% at 50% 100%, ${C.accent} 0%, transparent 100%), radial-gradient(60% 16% at 50% 0%, ${VIOLETA} 0%, transparent 100%)`,
      }}
    />
  );
};

const CAE = ESCENAS[1].inicio + cuando(2, "otra") + 12;

/** Sacudida de 8 cuadros cuando cae el celular. El acercamiento evita que se vea el borde. */
export const sacude = (frame: number): string | undefined => {
  const t = frame - CAE;
  if (t < 0 || t >= 8) return undefined;
  const f = (1 - t / 8) ** 1.5;
  return `translate(${(Math.sin(t * 2.3 + 1) * 8 * f).toFixed(2)}px, ${(Math.cos(t * 2.9) * 10 * f).toFixed(2)}px) scale(${1 + 0.022 * f})`;
};

const Escena: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => (
  <Sequence name={`Destellos ${n}`} from={ESCENAS[n - 1].inicio} durationInFrames={ESCENAS[n - 1].largo}>
    {children}
  </Sequence>
);

export const Destellos: React.FC = () => {
  const contesta = cuando(2, "contesta") - 4;
  const crea = cuando(4, "crea-agente-web");
  const tres = cuando(6, "tres");
  return (
    <>
      <Escena n={2}>
        <Chispas x={300} y={1215} en={cuando(2, "otra") + 12} n={30} fuerza={0.75} arriba />
        <Aro x={500} y={915} en={contesta} de={120} a={560} />
        <Chispas x={500} y={915} en={contesta} n={36} radio={250} />
      </Escena>
      <Escena n={3}>
        {["consultorio", "cafetería", "gimnasio"].map((p) => (
          <Barrido key={p} x={140} y={340} w={800} h={890} radio={40} en={cuando(3, p) - 6} fuerza={0.45} />
        ))}
      </Escena>
      <Escena n={4}>
        <Destello x={540} y={500} en={crea} />
        <Aro x={540} y={500} en={crea} de={170} a={860} dur={34} />
        <Aro x={540} y={500} en={crea + 6} de={170} a={620} dur={30} />
        <Chispas x={540} y={500} en={crea} n={54} fuerza={1.25} radio={150} />
      </Escena>
      <Escena n={5}>
        <Aro x={805} y={1171} en={CLIC_PUBLICAR + 3} de={60} a={420} />
        <Chispas x={805} y={1171} en={CLIC_PUBLICAR + 3} n={46} fuerza={1.1} radio={85} arriba />
      </Escena>
      <Escena n={6}>
        <Aro x={540} y={925} en={tres} de={190} a={640} />
        <Chispas x={540} y={925} en={tres} n={38} radio={250} />
      </Escena>
      <Escena n={7}>
        <Barrido x={140} y={290} w={388} h={452} en={cuando(7, "Haiku")} />
        <Barrido x={552} y={290} w={388} h={452} en={cuando(7, "Sonnet")} />
      </Escena>
      <Escena n={8}>
        <Aro x={540} y={412} en={14} de={140} a={620} dur={30} />
        <Barrido x={140} y={936} w={800} h={300} en={cuando(8, "comentarios") + 8} fuerza={0.4} />
      </Escena>
    </>
  );
};

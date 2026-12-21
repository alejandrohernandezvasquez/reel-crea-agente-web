// SPDX-License-Identifier: MIT
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../brand/brand";
import { Orbe } from "../../components";
import { ease, enterStyle, progress } from "../../lib/motion";
import { CAPTIONS, ENTRADA, ESCENAS, SALIDA } from "./tiempos";

export const C = brand.colors;
export const mono = brand.fontDisplay;
export const sans = brand.fontBody;
export const camara = Easing.bezier(0.6, 0, 0.4, 1); // medida en la referencia 3
export const VIOLETA = "#A78BFA"; // morado de marca aclarado para que se lea sobre fondo oscuro

export const FIJO = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Entrada de tarjeta medida en la referencia 6: 10 cuadros, con desenfoque y sin rebote. */
export const entra = (frame: number, en: number, d = 30, dur = 10): React.CSSProperties =>
  enterStyle(progress(frame, en, dur), d);

/** Salida de escena. Termina antes de que entre lo siguiente para no ensuciar la mitad. */
export const useSalida = (n: number) =>
  progress(useCurrentFrame(), ESCENAS[n - 1].largo - 3, SALIDA - 3, ease.in);

/** Borde oscuro para texto que puede quedar sobre páginas claras. Sobre fondo oscuro no se nota. */
export const contorno: React.CSSProperties = {
  WebkitTextStroke: `12px ${brand.colors.background}`,
  paintOrder: "stroke fill",
  textShadow: `0 0 24px ${brand.colors.background}, 0 0 48px ${brand.colors.background}`,
};

export const Caja: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ x, y, w, h, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", ...style }}>
    {children}
  </div>
);

export const vidrio = (activo = 0): React.CSSProperties => ({
  background: `linear-gradient(160deg, rgba(79,195,207,${0.1 + 0.16 * activo}) 0%, rgba(35,103,163,${0.12 + 0.16 * activo}) 100%), ${C.surface}`,
  border: `2px solid rgba(79,195,207,${0.22 + 0.7 * activo})`,
  borderRadius: brand.radius,
  boxShadow: `0 0 ${50 * activo}px rgba(79,195,207,${0.35 * activo}), 0 24px 60px rgba(0,0,0,0.35)`,
});

export const Fondo: React.FC = () => {
  const frame = useCurrentFrame();
  const a = Math.sin(frame / 160) * 8;
  return (
    <AbsoluteFill style={{ background: C.background }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(90% 42% at ${8 + a}% 4%, #1B4350 0%, transparent 78%), radial-gradient(100% 46% at ${96 - a}% 98%, ${C.accent2} 0%, transparent 78%), radial-gradient(70% 34% at ${88 + a}% 46%, #14345C 0%, transparent 80%)`,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.28,
          backgroundImage: "radial-gradient(circle at 38% 34%, #6F97B8 0, #28456B 3px, transparent 6px)",
          backgroundSize: "54px 54px",
          backgroundPosition: `0px ${-frame * 0.25}px`,
          maskImage: "radial-gradient(75% 50% at 85% 75%, #000 0%, transparent 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// ---------- Chat ----------
export type Mensaje = { de: "visitante" | "agente"; en: number; partes: string[]; paso?: number };

export const Burbuja: React.FC<{ m: Mensaje; size: number }> = ({ m, size }) => {
  const frame = useCurrentFrame();
  if (frame < m.en) return null;
  const mio = m.de === "visitante";
  return (
    <div
      style={{
        alignSelf: mio ? "flex-end" : "flex-start",
        maxWidth: "92%",
        padding: `${size * 0.36}px ${size * 0.55}px`,
        borderRadius: size * 0.65,
        [mio ? "borderBottomRightRadius" : "borderBottomLeftRadius"]: size * 0.15,
        background: mio ? C.blue : "#22344D",
        color: "#fff",
        fontFamily: sans,
        fontWeight: 600,
        fontSize: size,
        lineHeight: 1.26,
        transformOrigin: mio ? "100% 100%" : "0% 100%",
        ...entra(frame, m.en, 24, 8),
      }}
    >
      {m.partes.map((p, i) => (
        <span key={i} style={{ opacity: frame >= m.en + i * (m.paso ?? 10) ? 1 : 0 }}>
          {p}{" "}
        </span>
      ))}
    </div>
  );
};

export const Escribiendo: React.FC<{ de: number; a: number; size: number }> = ({ de, a, size }) => {
  const frame = useCurrentFrame();
  if (frame < de || frame >= a) return null;
  return (
    <div
      style={{
        alignSelf: "flex-start",
        display: "flex",
        gap: size * 0.24,
        padding: `${size * 0.6}px ${size * 0.65}px`,
        borderRadius: size * 0.65,
        background: "#22344D",
        ...entra(frame, de, 16, 6),
      }}
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: size * 0.28,
            height: size * 0.28,
            borderRadius: "50%",
            background: C.accent,
            opacity: 0.45 + 0.55 * Math.max(0, Math.sin((frame - de) / 3.5 - i * 0.9)),
          }}
        />
      ))}
    </div>
  );
};

export const CabeceraChat: React.FC<{ size: number }> = ({ size }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: size * 0.2,
      padding: `${size * 0.3}px ${size * 0.5}px`,
      borderBottom: "2px solid rgba(255,255,255,0.1)",
      background: "#133455",
      flexShrink: 0,
      fontFamily: sans,
    }}
  >
    <div style={{ width: size * 1.5, height: size * 1.5, display: "grid", placeItems: "center" }}>
      <Orbe size={size} rings={0} />
    </div>
    <div style={{ flex: 1, color: "#fff", fontWeight: 700, fontSize: size }}>Asistente</div>
    <span style={{ width: size * 0.4, height: size * 0.4, borderRadius: "50%", background: C.online }} />
  </div>
);

export const Telefono: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      position: "absolute",
      width: 620,
      height: 960,
      borderRadius: 72,
      padding: 16,
      boxSizing: "border-box",
      background: "linear-gradient(150deg,#3B4C63,#111B2B 45%,#2A3A52)",
      boxShadow: "0 50px 120px rgba(0,0,0,0.6)",
      ...style,
    }}
  >
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 58, overflow: "hidden", background: "#0A1526" }}>
      {children}
    </div>
  </div>
);

/** Página genérica dentro del celular. `luz` de 0 (a oscuras) a 1 (encendida). */
export const PaginaGenerica: React.FC<{ luz: number }> = ({ luz }) => (
  <AbsoluteFill style={{ background: "#EAF4F7", filter: `brightness(${0.25 + 0.75 * luz}) saturate(${0.5 + 0.5 * luz})` }}>
    <div style={{ padding: "44px 40px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 46, color: "#12324F" }}>Tu negocio</div>
      <div style={{ display: "grid", gap: 8 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 46, height: 6, borderRadius: 3, background: "#12324F" }} />
        ))}
      </div>
    </div>
    <div style={{ margin: "30px 40px 0", height: 300, borderRadius: 30, background: `linear-gradient(130deg, ${C.accent}, ${C.blue} 60%, ${C.accent2})` }} />
    <div style={{ margin: "34px 40px 0", width: 400, height: 30, borderRadius: 15, background: "#12324F" }} />
    <div style={{ margin: "18px 40px 0", width: 300, height: 20, borderRadius: 10, background: "#9DB7C6" }} />
    <div style={{ margin: "40px 40px 0", display: "flex", gap: 24 }}>
      {[0, 1].map((i) => (
        <div key={i} style={{ flex: 1, height: 210, borderRadius: 26, background: "#fff", border: "3px solid #D2E3EA" }} />
      ))}
    </div>
  </AbsoluteFill>
);

// ---------- Cursor ----------
export const Cursor: React.FC<{ desde: [number, number]; hasta: [number, number]; sale: number; clic: number }> = ({
  desde,
  hasta,
  sale,
  clic,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, sale, clic - 4 - sale);
  const s = interpolate(frame, [clic - 1, clic + 2, clic + 5], [1, 0.82, 1], FIJO);
  return (
    <svg
      width={96}
      height={96}
      viewBox="0 0 24 24"
      style={{
        position: "absolute",
        left: desde[0] + (hasta[0] - desde[0]) * p,
        top: desde[1] + (hasta[1] - desde[1]) * p,
        opacity: progress(frame, sale, 5),
        transform: `rotate(${(1 - p) * 20}deg) scale(${s})`,
        transformOrigin: "20% 12%",
        filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.5))",
      }}
    >
      <path d="M5 3l14 8.2-6.3 1.5-3.3 5.9z" fill="#fff" stroke="#0B1626" strokeWidth={1.4} strokeLinejoin="round" />
    </svg>
  );
};

// ---------- Hilo de luz ----------
export const Hilo: React.FC<{ d: string; de: number; dur: number; cola?: number; grosor?: number }> = ({
  d,
  de,
  dur,
  cola = 0.42,
  grosor = 7,
}) => {
  const frame = useCurrentFrame();
  if (frame < de || frame > de + dur) return null;
  const cabeza = interpolate(frame, [de, de + dur], [0, 1 + cola], { ...FIJO, easing: camara });
  const ini = Math.max(0, cabeza - cola);
  const largo = Math.min(1, cabeza) - ini;
  if (largo < 0.004) return null;
  const trazo = {
    d,
    pathLength: 1,
    fill: "none",
    strokeLinecap: "round",
    strokeDasharray: `${largo} 2`,
    strokeDashoffset: -ini,
  } as const;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920}>
        <defs>
          <linearGradient id="hilo" gradientUnits="userSpaceOnUse" x1={0} y1={300} x2={1080} y2={1300}>
            <stop offset="0" stopColor={C.accent} />
            <stop offset="1" stopColor={VIOLETA} />
          </linearGradient>
        </defs>
        <path {...trazo} stroke="url(#hilo)" strokeWidth={grosor * 4} opacity={0.35} style={{ filter: "blur(14px)" }} />
        <path {...trazo} stroke="url(#hilo)" strokeWidth={grosor} />
        <path {...trazo} stroke="#fff" strokeWidth={grosor * 0.35} opacity={0.9} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------- Subtítulos ----------
const CLAVE =
  /^(contesta|conversación|información|limpieza|abren|inscripción|contacto|crea-agente-web|claude|code|haiku|sonnet|fases|sí|bots|tope|tres|dólares|llave|abierto|reto|comentarios|clientes)$/iu;

type Trozo = { text: string; en: number; fin: number };

/** Páginas de 1 a 3 palabras que se cortan en la puntuación. */
const paginas = (n: number) => {
  const salida: Trozo[][] = [];
  let actual: Trozo[] = [];
  const cierra = () => {
    if (actual.length) salida.push(actual);
    actual = [];
  };
  for (const c of CAPTIONS[n - 1]) {
    const text = c.text.trim();
    const largo = actual.reduce((a, b) => a + b.text.length + 1, 0);
    if (actual.length === 3 || largo + text.length > 19) cierra();
    actual.push({ text, en: Math.floor(ENTRADA + (c.startMs * 30) / 1000), fin: ENTRADA + (c.endMs * 30) / 1000 });
    if (/[.,?]$/.test(text)) cierra();
  }
  cierra();
  return salida;
};
const PAGINAS = CAPTIONS.map((_, i) => paginas(i + 1));

export const Subtitulos: React.FC<{ n: number }> = ({ n }) => {
  const frame = useCurrentFrame();
  const ps = PAGINAS[n - 1];
  const i = ps.findLastIndex((p) => frame >= p[0].en);
  if (i < 0) return null;
  const pagina = ps[i];
  if (frame >= Math.min(pagina[pagina.length - 1].fin + 9, ps[i + 1]?.[0].en ?? Infinity)) return null;
  const activa = pagina.findLastIndex((p) => frame >= p.en);
  return (
    <div
      style={{
        position: "absolute",
        left: 110,
        width: 860,
        top: 1330,
        transform: "translateY(-50%)",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0 32px",
        fontFamily: sans,
        fontWeight: 700,
        fontSize: 80,
        lineHeight: 1.15,
        letterSpacing: "-0.02em",
      }}
    >
      {pagina.map((p, k) => (
        <span
          key={k}
          style={{
            display: "inline-block",
            opacity: k <= activa ? 1 : 0.38, // la página completa queda centrada desde el inicio
            transform: `scale(${k <= activa ? interpolate(frame - p.en, [0, 3, 6], [1 + 0.25 * Math.min(1, 4 / p.text.length), 0.98, 1], FIJO) : 1})`,
            color: k === activa || (k < activa && CLAVE.test(p.text.replace(/[.,¿?]/g, ""))) ? C.accent : "#fff",
            WebkitTextStroke: `14px ${C.background}`,
            paintOrder: "stroke fill",
            filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.6))",
          }}
        >
          {p.text}
        </span>
      ))}
    </div>
  );
};

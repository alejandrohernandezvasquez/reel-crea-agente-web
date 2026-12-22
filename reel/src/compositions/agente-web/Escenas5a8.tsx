// SPDX-License-Identifier: MIT
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Orbe } from "../../components";
import { ease, progress } from "../../lib/motion";
import { C, Caja, contorno, Cursor, entra, FIJO, mono, sans, useSalida, vidrio, VIOLETA } from "./comun";
import { cuando } from "./tiempos";

// ---------- 5 · Montaje ----------
export const FASES: [string, number][] = [
  ["Taller", cuando(5, "fases") + 4],
  ["Ruta", cuando(5, "camino") - 8],
  ["Cuentas", cuando(5, "te", 2) - 6],
  ["Entrevista", cuando(5, "sobre")],
  ["Copiar y conectar", cuando(5, "conecta")],
  ["Llave y prueba", cuando(5, "pruebas")],
  ["Guardar", cuando(5, "computadora") + 18],
  ["Publicar", cuando(5, "publica")],
];
export const CLIC_PUBLICAR = cuando(5, "sí");

export const Montaje: React.FC = () => {
  const frame = useCurrentFrame();
  const out = useSalida(5);
  const orden = "ponle un agente de chat a mi sitio";
  const letras = Math.max(0, Math.min(orden.length, Math.floor((frame - 14) / 1.9)));
  const activa = FASES.findLastIndex(([, en]) => frame >= en);
  const lista = cuando(5, "ocho") - 6;
  const dialogo = cuando(5, "publica") + 6;
  const d = progress(frame, dialogo, 10);
  const hecho = frame >= CLIC_PUBLICAR + 5;
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `scale(${1 - 0.06 * out})` }}>
      <div style={{ filter: `blur(${5 * d}px)`, opacity: 1 - 0.72 * d }}>
        <Caja
          x={140}
          y={285}
          w={800}
          h={216}
          style={{ borderRadius: 28, background: "#0A1322", border: "2px solid rgba(79,195,207,0.35)", overflow: "hidden", ...entra(frame, 5, 50, 12) }}
        >
          <div style={{ height: 52, background: "#17263A", display: "flex", alignItems: "center", gap: 14, padding: "0 26px" }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: 16, height: 16, borderRadius: "50%", background: "#4A6079" }} />
            ))}
          </div>
          <div style={{ padding: "20px 30px", fontFamily: mono, fontWeight: 600, fontSize: 46, lineHeight: 1.32, color: "#fff" }}>
            <span style={{ color: C.accent }}>› </span>
            {orden.slice(0, letras)}
            <span style={{ color: C.accent, opacity: letras < orden.length || Math.floor(frame / 15) % 2 ? 1 : 0 }}>▌</span>
          </div>
        </Caja>
        {FASES.map(([nombre, en], i) => {
          const on = i === activa ? progress(frame, en, 4) : 0;
          const lista_ = i < activa;
          return (
            <Caja
              key={nombre}
              x={140}
              y={524 + i * 78}
              w={800}
              h={70}
              style={{
                ...vidrio(on),
                borderRadius: 20,
                boxShadow: on ? "0 0 40px rgba(79,195,207,0.35)" : "none",
                display: "flex",
                alignItems: "center",
                gap: 24,
                padding: "0 24px",
                fontFamily: mono,
                fontWeight: 600,
                fontSize: 44,
                color: on ? "#fff" : lista_ ? C.accent : "#9FB2C3",
                ...entra(frame, lista + i * 3),
              }}
            >
              <span style={{ width: 40 }}>{i}</span>
              <span style={{ flex: 1 }}>{nombre}</span>
              {lista_ ? (
                <svg width={42} height={42} viewBox="0 0 24 24" fill="none" stroke={C.online} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.500L19 7.500" />
                </svg>
              ) : null}
            </Caja>
          );
        })}
        <Caja x={140} y={1164} w={800} style={{ textAlign: "center", fontFamily: sans, fontWeight: 600, fontSize: 48, color: "#fff", ...entra(frame, lista + 30) }}>
          No necesitas saber programar
        </Caja>
      </div>
      {frame >= dialogo ? (
        <>
          <Caja x={190} y={620} w={700} h={350} style={{ ...vidrio(0.5), borderRadius: 40, textAlign: "center", padding: "44px 40px", ...entra(frame, dialogo, 40) }}>
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 68, lineHeight: 1.2, color: "#fff" }}>{hecho ? "Publicado" : "¿Lo publico?"}</div>
            <div
              style={{
                margin: "36px auto 0",
                width: 300,
                height: 120,
                borderRadius: 36,
                display: "grid",
                placeItems: "center",
                fontFamily: sans,
                fontWeight: 700,
                fontSize: 64,
                color: "#08243A",
                background: hecho ? C.online : C.accent,
                transform: `scale(${interpolate(frame, [CLIC_PUBLICAR - 1, CLIC_PUBLICAR + 2, CLIC_PUBLICAR + 5], [1, 0.92, 1], FIJO)})`,
              }}
            >
              Sí
            </div>
          </Caja>
          <Cursor desde={[860, 1120]} hasta={[600, 862]} sale={dialogo + 8} clic={CLIC_PUBLICAR} />
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- 6 · Protección y costo ----------
export const ESCUDOS: [string, string, number, string][] = [
  ["Filtro anti-bots", "En cada mensaje", cuando(6, "Filtra"), "M12 3l7.500 3v5.500c0 4.700-3.100 8-7.500 9.500-4.400-1.500-7.500-4.800-7.500-9.500V6zM9 12l2.200 2.200L15.200 10"],
  ["10 mensajes", "Por minuto y conexión", cuando(6, "limita"), "M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2.500 2M9.500 2h5"],
  ["Tope diario", "Al llegar, deja de gastar", cuando(6, "tope"), "M4 20h16M6.500 16V10M12 16V6.500M17.500 16v-4M4 3h16"],
];

/** Con `conteo`, la cifra sube de 0 a 1,000 al decir mil. Lo usa la versión 2. */
export const Proteccion: React.FC<{ conteo?: boolean }> = ({ conteo = false }) => {
  const frame = useCurrentFrame();
  const out = useSalida(6);
  const con = cuando(6, "Con");
  const sube = progress(frame, con - 4, 8, ease.in);
  const tres = cuando(6, "tres");
  const cifra = progress(frame, tres, 18);
  // El punto baja por la línea y llega justo cuando se nombra cada protección.
  const punto = interpolate(frame, [20, ...ESCUDOS.map((e) => e[2])], [320, 402, 662, 922], FIJO);
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `translateY(${-60 * out}px)` }}>
      {sube < 1 ? (
        <div style={{ position: "absolute", inset: 0, opacity: 1 - sube, transform: `translateY(${-90 * sube}px)` }}>
          <Caja x={162} y={320} w={6} h={660} style={{ background: "rgba(79,195,207,0.22)", borderRadius: 3, ...entra(frame, 8) }} />
          <Caja x={162} y={320} w={6} h={punto - 320} style={{ background: `linear-gradient(${VIOLETA}, ${C.accent})`, borderRadius: 3 }} />
          {ESCUDOS.map(([t, s, en, icono], i) => {
            const on = progress(frame, en, 4);
            return (
              <Caja
                key={t}
                x={214}
                y={290 + i * 260}
                w={726}
                h={224}
                style={{ ...vidrio(on), display: "flex", alignItems: "center", gap: 32, padding: "0 34px", ...entra(frame, 8 + i * 5) }}
              >
                <svg width={118} height={118} viewBox="0 0 24 24" fill="none" stroke={on > 0.5 ? C.accent : "#8BA2B6"} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <path d={icono} />
                </svg>
                <div style={{ fontFamily: sans, color: on > 0.5 ? "#fff" : "#A9BAC8" }}>
                  <div style={{ fontWeight: 700, fontSize: 62, lineHeight: 1.15, whiteSpace: "nowrap" }}>{t}</div>
                  <div style={{ fontSize: 42, marginTop: 8, whiteSpace: "nowrap" }}>{s}</div>
                </div>
              </Caja>
            );
          })}
          <div style={{ position: "absolute", left: 147, top: punto - 18, width: 36, height: 36, borderRadius: "50%", background: "#fff", boxShadow: `0 0 34px 12px ${C.accent}`, opacity: progress(frame, 14, 6) }} />
        </div>
      ) : null}
      <Caja x={90} y={330} w={900} style={{ ...contorno, textAlign: "center", fontFamily: sans, fontSize: 64, color: "#C6D6E2", ...entra(frame, con + 4) }}>
        Con <b style={{ color: "#fff" }}>Claude Haiku</b>
      </Caja>
      <Caja x={90} y={470} w={900} style={{ ...contorno, textAlign: "center", ...entra(frame, cuando(6, "mil")) }}>
        <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 170, lineHeight: 1.05, letterSpacing: "-0.05em", color: "#fff" }}>{conteo ? Math.round(1000 * progress(frame, cuando(6, "mil"), 20, ease.in)).toLocaleString("en-US") : "1,000"}</div>
        <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 64, color: "#fff" }}>conversaciones</div>
      </Caja>
      <Caja
        x={90}
        y={790}
        w={900}
        style={{
          textAlign: "center",
          fontFamily: mono,
          fontWeight: 800,
          fontSize: 250,
          lineHeight: 1.1,
          letterSpacing: "-0.06em",
          whiteSpace: "nowrap",
          color: C.accent,
          textShadow: `0 0 ${80 * cifra}px rgba(79,195,207,0.5)`,
          opacity: frame >= tres ? 1 : 0,
          transform: `scale(${1.22 - 0.22 * cifra})`,
        }}
      >
        <span style={{ fontSize: 170, marginRight: 34, verticalAlign: "0.12em" }}>≈</span>$3
      </Caja>
      <Caja x={90} y={1080} w={900} style={{ ...contorno, textAlign: "center", fontFamily: sans, fontWeight: 600, fontSize: 60, color: C.accent, ...entra(frame, tres + 6) }}>
        dólares, aproximado
      </Caja>
    </AbsoluteFill>
  );
};

// ---------- 7 · Modelo ----------
export const Modelo: React.FC = () => {
  const frame = useCurrentFrame();
  const out = useSalida(7);
  const usas = cuando(7, "usa");
  const sonnet = cuando(7, "Sonnet");
  const modelos = [
    { n: "Haiku", s: "Para empezar", x: "El de menor costo", on: progress(frame, cuando(7, "Haiku"), 4) * (1 - progress(frame, sonnet, 4)) },
    { n: "Sonnet", s: "Respuestas más elaboradas", x: "Cuesta unas 20 veces más", on: progress(frame, sonnet, 4) * (1 - progress(frame, usas, 6)) },
  ];
  const requisitos: [string, number][] = [
    ["Saldo desde 5 USD", cuando(7, "saldo")],
    ["Plan de pago de Claude", cuando(7, "plan")],
  ];
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `translateY(${90 * out}px)` }}>
      {modelos.map((m, i) => (
        <Caja key={m.n} x={140 + i * 412} y={290} w={388} h={452} style={{ ...vidrio(m.on), padding: "30px 32px", fontFamily: sans, ...entra(frame, 7 + i * 5, 50) }}>
          <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 88, lineHeight: 1.2, letterSpacing: "-0.05em", color: m.on > 0.5 ? C.accent : "#fff" }}>{m.n}</div>
          <div style={{ fontWeight: 600, fontSize: 46, lineHeight: 1.22, color: "#fff", marginTop: 6, height: 170 }}>{m.s}</div>
          <div style={{ fontSize: 42, lineHeight: 1.2, color: "#B4C5D3", marginTop: 12 }}>{m.x}</div>
        </Caja>
      ))}
      <Caja x={140} y={764} w={800} h={188} style={{ ...vidrio(progress(frame, cuando(7, "llave"), 4)), padding: "20px 36px", ...entra(frame, usas) }}>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 54, lineHeight: 1.25, color: "#fff" }}>Tu propia llave</div>
        <div style={{ fontFamily: mono, fontWeight: 600, fontSize: 64, lineHeight: 1, letterSpacing: "0.04em", color: C.accent, marginTop: 20 }}>
          {"*".repeat(Math.max(0, Math.min(17, frame - usas - 6)))}
        </div>
      </Caja>
      {requisitos.map(([t, en], i) => (
        <Caja
          key={t}
          x={140}
          y={974 + i * 128}
          w={800}
          h={108}
          style={{ ...vidrio(0), borderRadius: 24, display: "flex", alignItems: "center", gap: 26, padding: "0 36px", fontFamily: sans, fontWeight: 600, fontSize: 52, color: "#fff", ...entra(frame, en) }}
        >
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: C.accent }} />
          {t}
        </Caja>
      ))}
    </AbsoluteFill>
  );
};

// ---------- 8 · Cierre ----------
export const Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const p = progress(frame, 5, 14);
  const abre = progress(frame, 12, 20, ease.inOut);
  return (
    <AbsoluteFill>
      <Caja x={390} y={262} w={300} style={{ opacity: p, transform: `scale(${0.82 + 0.18 * p})` }}>
        <Orbe size={200} rings={progress(frame, 16, 14)} />
      </Caja>
      <Caja
        x={90}
        y={565}
        w={900}
        style={{
          textAlign: "center",
          fontFamily: mono,
          fontWeight: 800,
          fontSize: 98,
          letterSpacing: "-0.035em",
          color: "#fff",
          whiteSpace: "nowrap",
          clipPath: `inset(-10% ${(1 - abre) * 100}% -10% 0)`,
        }}
      >
        crea-agente-web
      </Caja>
      <Caja x={240} y={716} w={600} h={100} style={{ borderRadius: 50, background: C.accent, display: "grid", placeItems: "center", fontFamily: sans, fontWeight: 700, fontSize: 54, color: "#08243A", ...entra(frame, cuando(8, "enlace")) }}>
        Enlace en la bio
      </Caja>
      <Caja x={90} y={842} w={900} style={{ ...contorno, textAlign: "center", fontFamily: sans, fontSize: 46, lineHeight: 1.3, color: "#C6D6E2", ...entra(frame, cuando(8, "hecho")) }}>
        Hecho con código · <b style={{ color: "#fff" }}>Reto de Todo de IA</b>
      </Caja>
      <Caja x={140} y={936} w={800} h={300} style={{ ...vidrio(0.45), padding: "32px 38px", fontFamily: sans, ...entra(frame, cuando(8, "comentarios"), 40) }}>
        <div style={{ fontWeight: 700, fontSize: 54, lineHeight: 1.2, color: "#fff" }}>¿Qué te preguntan más tus clientes?</div>
        <div style={{ marginTop: 24, height: 84, borderRadius: 42, border: "2px solid rgba(255,255,255,0.35)", display: "flex", alignItems: "center", padding: "0 32px", fontSize: 44, color: "#C6D6E2" }}>
          Escríbelo en los comentarios
        </div>
      </Caja>
    </AbsoluteFill>
  );
};

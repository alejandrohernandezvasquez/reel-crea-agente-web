// SPDX-License-Identifier: MIT
import { AbsoluteFill } from "remotion";
import { C, mono, sans } from "./agente-web/comun";

// Imagen del README: qué contiene el repo, con el estilo del banner de crea-agente-web.
export const CONTENIDO_REPO_DURATION = 1;

const ARBOL: [string, string][] = [
  ["README.md", "créditos y cómo reproducir"],
  ["PROMPT-INICIAL-RETO…md", "el prompt del reto"],
  ["instalar.mjs", "monta el reel en el estudio"],
  ["reel/src/", "8 escenas y mundo 3D"],
  ["reel/storyboards/", "hechos, guion y storyboard"],
  ["reel/herramientas/", "voz, subtítulos y tema Brasa"],
  ["reel/public/voz/", "voz con tiempo por palabra"],
  ["docs/", "portadas y texto del post"],
];

const VERSIONES = [
  { nombre: "Mundo", nota: "Turquesa y morado", colores: ["#060A14", "#4FC3CF", "#2367A3", "#5B2E86"] },
  { nombre: "Brasa", nota: "La que se publica", colores: ["#0E0513", "#FFB52E", "#D81E66", "#7A1FA2"] },
];

const Chip: React.FC<{ t: string }> = ({ t }) => (
  <div style={{ padding: "10px 22px", borderRadius: 999, border: "2px solid rgba(79,195,207,0.35)", background: "rgba(13,28,46,0.8)", fontFamily: sans, fontWeight: 600, fontSize: 26, color: "#E4EEF4" }}>
    {t}
  </div>
);

export const ContenidoRepo: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(60% 70% at 12% 15%, rgba(79,195,207,0.18), transparent 60%), radial-gradient(55% 80% at 95% 85%, rgba(216,30,102,0.28), transparent 65%), radial-gradient(60% 70% at 80% 20%, rgba(91,46,134,0.55), transparent 70%), ${C.background}`,
    }}
  >
    {/* Columna izquierda */}
    <div style={{ position: "absolute", left: 110, top: 165, width: 800 }}>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 26, letterSpacing: "0.22em", color: C.accent }}>RETO DE TODO DE IA</div>
      <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 66, letterSpacing: "-0.04em", color: "#fff", marginTop: 18, whiteSpace: "nowrap" }}>
        reel-crea-agente-web
      </div>
      <div style={{ fontFamily: sans, fontSize: 36, lineHeight: 1.3, color: "#C6D6E2", marginTop: 18 }}>
        Reel hecho solo con código, con <b style={{ color: "#fff" }}>Motion Architect</b> de Enrique Rocha
      </div>
      <div style={{ display: "flex", gap: 14, marginTop: 34, flexWrap: "wrap" }}>
        {["Remotion", "Claude Code", "edge-tts", "Canvas 3D"].map((t) => (
          <Chip key={t} t={t} />
        ))}
      </div>
      <div style={{ display: "flex", gap: 24, marginTop: 50 }}>
        {VERSIONES.map((v) => (
          <div key={v.nombre} style={{ flex: 1, padding: "22px 26px", borderRadius: 26, background: "rgba(13,28,46,0.75)", border: "2px solid rgba(255,255,255,0.12)" }}>
            <div style={{ display: "flex", gap: 10 }}>
              {v.colores.map((c) => (
                <div key={c} style={{ width: 46, height: 46, borderRadius: 14, background: c, border: "2px solid rgba(255,255,255,0.18)" }} />
              ))}
            </div>
            <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 40, color: "#fff", marginTop: 16 }}>{v.nombre}</div>
            <div style={{ fontFamily: sans, fontSize: 26, color: "#9DB0C0", marginTop: 4 }}>{v.nota}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 50, padding: "22px 30px", borderRadius: 22, border: "2px solid rgba(255,255,255,0.12)", background: "rgba(6,10,20,0.6)", fontFamily: mono, fontWeight: 700, fontSize: 30, color: "#fff" }}>
        <span style={{ color: C.accent }}>›</span> node instalar.mjs ./motion-architect
        <span style={{ display: "inline-block", width: 16, height: 34, background: C.accent, marginLeft: 10, verticalAlign: "middle" }} />
      </div>
    </div>

    {/* Tarjeta con el contenido del repo */}
    <div
      style={{
        position: "absolute",
        left: 990,
        top: 175,
        width: 820,
        borderRadius: 34,
        overflow: "hidden",
        background: "rgba(13,28,46,0.92)",
        border: "2px solid rgba(79,195,207,0.35)",
        boxShadow: "0 40px 100px rgba(0,0,0,0.55)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "24px 30px", borderBottom: "2px solid rgba(255,255,255,0.08)", background: "rgba(35,103,163,0.25)" }}>
        {["#FF5C5C", "#FFB52E", C.online].map((c) => (
          <div key={c} style={{ width: 18, height: 18, borderRadius: "50%", background: c }} />
        ))}
        <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 28, color: "#fff", marginLeft: 14 }}>Qué contiene el repo</div>
      </div>
      <div style={{ padding: "22px 30px 30px", display: "flex", flexDirection: "column", gap: 16 }}>
        {ARBOL.map(([ruta, que]) => (
          <div key={ruta} style={{ display: "flex", alignItems: "baseline", gap: 20 }}>
            <div style={{ width: 380, fontFamily: mono, fontWeight: 700, fontSize: 26, color: C.accent, whiteSpace: "nowrap" }}>{ruta}</div>
            <div style={{ fontFamily: sans, fontSize: 26, color: "#DDE7EE" }}>{que}</div>
          </div>
        ))}
        <div style={{ marginTop: 10, paddingTop: 18, borderTop: "2px solid rgba(255,255,255,0.08)", fontFamily: sans, fontSize: 24, lineHeight: 1.35, color: "#9DB0C0" }}>
          La skill, el estudio y los efectos son de Motion Architect y no vienen copiados aquí. Se instala sobre su repo original.
        </div>
      </div>
    </div>
  </AbsoluteFill>
);

// SPDX-License-Identifier: MIT
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { progress } from "../../lib/motion";
import { C, Caja, Cursor, entra, FIJO, mono, sans, useSalida, vidrio } from "./comun";
import { CLIC_PUBLICAR, FASES } from "./Escenas5a8";
import { cuando } from "./tiempos";

// Escena 5 con el centro libre: ahí Mundo construye el agente en wireframe, una pieza por fase.
export const MontajeConstruccion: React.FC = () => {
  const frame = useCurrentFrame();
  const out = useSalida(5);
  const orden = "ponle un agente de chat a mi sitio";
  const letras = Math.max(0, Math.min(orden.length, Math.floor((frame - 14) / 1.9)));
  const activa = Math.max(0, FASES.findLastIndex(([, en]) => frame >= en));
  const tira = cuando(5, "ocho") - 6;
  const dialogo = cuando(5, "publica") + 6;
  const hecho = frame >= CLIC_PUBLICAR + 5;
  return (
    <AbsoluteFill style={{ opacity: 1 - out }}>
      <Caja x={140} y={285} w={800} h={196} style={{ borderRadius: 28, background: "rgba(10,19,34,0.92)", border: "2px solid rgba(79,195,207,0.45)", overflow: "hidden", ...entra(frame, 5, 50, 12) }}>
        <div style={{ height: 40, background: "#17263A", display: "flex", alignItems: "center", gap: 14, padding: "0 26px" }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: 14, height: 14, borderRadius: "50%", background: "#4A6079" }} />
          ))}
        </div>
        <div style={{ padding: "14px 30px", fontFamily: mono, fontWeight: 600, fontSize: 46, lineHeight: 1.32, color: "#fff" }}>
          <span style={{ color: C.accent }}>› </span>
          {orden.slice(0, letras)}
          <span style={{ color: C.accent, opacity: letras < orden.length || Math.floor(frame / 15) % 2 ? 1 : 0 }}>▌</span>
        </div>
      </Caja>
      {frame < dialogo ? (
        <Caja x={140} y={1092} w={800} h={158} style={{ ...vidrio(0.35), padding: "22px 34px", ...entra(frame, tira) }}>
          <div key={activa} style={{ display: "flex", gap: 26, fontFamily: mono, fontWeight: 800, fontSize: 58, lineHeight: 1.25, color: "#fff", ...(activa ? entra(frame, FASES[activa][1], 20, 6) : {}) }}>
            <span style={{ color: C.accent }}>{activa}</span>
            {FASES[activa][0]}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            {FASES.map(([n, en]) => (
              <div key={n} style={{ flex: 1, height: 14, borderRadius: 7, background: "rgba(255,255,255,0.18)", overflow: "hidden" }}>
                <div style={{ width: `${100 * progress(frame, en, 12)}%`, height: "100%", borderRadius: 7, background: C.accent }} />
              </div>
            ))}
          </div>
        </Caja>
      ) : (
        <>
          <Caja x={140} y={1092} w={800} h={158} style={{ ...vidrio(0.6), display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px 0 38px", fontFamily: sans, fontWeight: 700, color: "#fff", ...entra(frame, dialogo, 30) }}>
            <div style={{ fontSize: 56, lineHeight: 1.1 }}>
              {hecho ? "Publicado" : "¿Lo publico?"}
              {hecho ? <div style={{ fontSize: 42, fontWeight: 600, color: C.accent }}>Sin saber programar</div> : null}
            </div>
            <div style={{ width: 210, height: 104, borderRadius: 32, display: "grid", placeItems: "center", fontSize: 60, color: "#08243A", background: hecho ? C.online : C.accent, transform: `scale(${interpolate(frame, [CLIC_PUBLICAR - 1, CLIC_PUBLICAR + 2, CLIC_PUBLICAR + 5], [1, 0.92, 1], FIJO)})` }}>Sí</div>
          </Caja>
          <Cursor desde={[560, 960]} hasta={[812, 1168]} sale={dialogo + 8} clic={CLIC_PUBLICAR} />
        </>
      )}
    </AbsoluteFill>
  );
};

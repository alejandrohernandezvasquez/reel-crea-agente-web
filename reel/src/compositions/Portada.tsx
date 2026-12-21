// SPDX-License-Identifier: MIT
import { AbsoluteFill } from "remotion";
import { Burbuja, C, CabeceraChat, Caja, Fondo, mono, sans, vidrio } from "./agente-web/comun";

// Portada del reel. Todo lo importante queda en el 3:4 central, de y 240 a y 1680.
export const PORTADA_DURATION = 60;

export const Portada: React.FC = () => (
  <AbsoluteFill>
    <Fondo />
    <Caja
      x={70}
      y={290}
      w={940}
      style={{ fontFamily: sans, fontWeight: 700, fontSize: 128, lineHeight: 1.04, letterSpacing: "-0.04em", color: "#fff", textAlign: "center" }}
    >
      Tu cliente
      <br />
      tiene dudas
    </Caja>
    <Caja x={70} y={570} w={940} style={{ fontFamily: sans, fontWeight: 700, fontSize: 76, letterSpacing: "-0.03em", color: C.accent, textAlign: "center" }}>
      Que tu sitio le conteste
    </Caja>
    <Caja x={110} y={700} w={860} h={680} style={{ ...vidrio(0.6), borderRadius: 52, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <CabeceraChat size={60} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 34, padding: "0 40px" }}>
        <Burbuja size={58} m={{ de: "visitante", en: 0, partes: ["¿Qué servicios tienen", "y cuánto cuestan?"] }} />
        <Burbuja size={58} m={{ de: "agente", en: 0, partes: ["Con gusto, le comparto", "servicios y precios."] }} />
      </div>
    </Caja>
    <Caja x={70} y={1430} w={940} style={{ fontFamily: mono, fontWeight: 800, fontSize: 88, letterSpacing: "-0.035em", color: "#fff", textAlign: "center" }}>
      crea-agente-web
    </Caja>
    <Caja x={70} y={1556} w={940} style={{ fontFamily: sans, fontWeight: 600, fontSize: 48, color: "#C6D6E2", textAlign: "center" }}>
      Skill para Claude Code
    </Caja>
  </AbsoluteFill>
);

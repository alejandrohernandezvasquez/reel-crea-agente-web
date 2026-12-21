// SPDX-License-Identifier: MIT
import { useCurrentFrame } from "remotion";
import { brand } from "../brand/brand";

// Globo del agente: esfera con brillo y dos anillos que giran lento.
// `size` es el diámetro de la esfera en px; los anillos sobresalen un 50 %.
export const Orbe: React.FC<{ size: number; rings?: number }> = ({ size, rings = 1 }) => {
  const frame = useCurrentFrame();
  const c = brand.colors;
  return (
    <svg width={size * 1.5} height={size * 1.5} viewBox="-75 -75 150 150" style={{ display: "block", overflow: "visible" }}>
      <defs>
        <radialGradient id="orbe-esfera" cx="32%" cy="24%" r="85%">
          <stop offset="0" stopColor="#D9FBFF" />
          <stop offset="0.28" stopColor={c.accent} />
          <stop offset="0.72" stopColor={c.blue} />
          <stop offset="1" stopColor="#0E2C55" />
        </radialGradient>
        <radialGradient id="orbe-halo">
          <stop offset="0.55" stopColor={c.accent} stopOpacity="0.38" />
          <stop offset="1" stopColor={c.accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g opacity={rings}>
        <circle r={75} fill="url(#orbe-halo)" />
        <circle r={60} fill="none" stroke={c.accent} strokeOpacity={0.75} strokeWidth={1.6} strokeDasharray="7 6" transform={`rotate(${frame * 0.6})`} />
        <circle r={69} fill="none" stroke="#D9FBFF" strokeOpacity={0.6} strokeWidth={1.4} strokeDasharray="150 284" transform={`rotate(${-frame * 0.9})`} />
      </g>
      <circle r={50} fill="url(#orbe-esfera)" />
      <path d="M-20 -17h40a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H-4l-11 10v-10h-5a6 6 0 0 1-6-6v-18a6 6 0 0 1 6-6z" fill="#fff" />
    </svg>
  );
};

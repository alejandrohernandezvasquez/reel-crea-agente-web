// SPDX-License-Identifier: MIT
import c1 from "../../../public/voz/captions-escena-01.json";
import c2 from "../../../public/voz/captions-escena-02.json";
import c3 from "../../../public/voz/captions-escena-03.json";
import c4 from "../../../public/voz/captions-escena-04.json";
import c5 from "../../../public/voz/captions-escena-05.json";
import c6 from "../../../public/voz/captions-escena-06.json";
import c7 from "../../../public/voz/captions-escena-07.json";
import c8 from "../../../public/voz/captions-escena-08.json";
import dur from "../../../public/voz/duraciones.json";
import { FPS } from "../../lib/formats";

export type Palabra = { text: string; startMs: number; endMs: number };
export const CAPTIONS: Palabra[][] = [c1, c2, c3, c4, c5, c6, c7, c8];

export const ENTRADA = 6; // cuadros antes de que empiece la voz
export const AIRE = 12; // cuadros después de la voz
export const FINAL = 66; // cierre quieto
export const SALIDA = 12; // la imagen que sale sigue viva dentro de la escena siguiente

// La voz fija la duración: si cambia el audio, cambia todo el reel.
let acumulado = 0;
export const ESCENAS = Object.values(dur).map((s, i, todas) => {
  const largo = Math.ceil(s * FPS) + ENTRADA + (i === todas.length - 1 ? FINAL : AIRE);
  const escena = { inicio: acumulado, largo };
  acumulado += largo;
  return escena;
});
export const AGENTE_WEB_DURATION = acumulado;

const limpia = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, "");

/** Cuadro, dentro de la escena, en que se dice la palabra (la n-ésima vez). */
export const cuando = (escena: number, palabra: string, n = 1) => {
  const halladas = CAPTIONS[escena - 1].filter((c) => limpia(c.text) === limpia(palabra));
  if (!halladas[n - 1]) throw new Error(`Escena ${escena}: no se dice "${palabra}" ${n} vez`);
  return ENTRADA + Math.round((halladas[n - 1].startMs / 1000) * FPS);
};

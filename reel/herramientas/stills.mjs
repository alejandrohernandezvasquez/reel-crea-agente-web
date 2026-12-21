// Saca varios cuadros con un solo empaquetado. Se corre desde studio/:
//   node herramientas/stills.mjs AgenteWeb-vertical carpeta 0 100 221
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";

const [id, carpeta, ...cuadros] = process.argv.slice(2);
const salida = path.resolve("out", carpeta);
fs.mkdirSync(salida, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve(process.env.ENTRADA ?? "src/index.ts") });
const navegador = await openBrowser("chrome");
const composition = await selectComposition({ serveUrl, id, puppeteerInstance: navegador });
const cola = cuadros.map(Number);
await Promise.all(
  Array.from({ length: 3 }, async () => {
    for (let f = cola.shift(); f !== undefined; f = cola.shift()) {
      const output = path.join(salida, `f${String(f).padStart(4, "0")}.png`);
      await renderStill({ composition, serveUrl, output, frame: f, puppeteerInstance: navegador, overwrite: true });
    }
  }),
);
await navegador.close({ silent: true });
console.log(`${cuadros.length} cuadros en ${salida} · duración ${composition.durationInFrames}`);
process.exit(0);

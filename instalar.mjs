// Instala el reel de crea-agente-web sobre un clon de Motion Architect de Enrique Rocha.
//   git clone https://github.com/soyenriquerocha/motion-architect
//   node instalar.mjs ./motion-architect
//
// Copia la carpeta reel/ dentro de motion-architect/studio/ y hace solo cuatro cambios
// al estudio: registra las composiciones, exporta el Orbe, cambia las dos fuentes y sube
// la versión de la librería de TypeScript. No toca ningún otro archivo. Se puede correr dos veces.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const destino = process.argv[2];
if (!destino) {
  console.error("Uso: node instalar.mjs <ruta al clon de motion-architect>");
  process.exit(1);
}
const studio = path.resolve(destino, "studio");
if (!fs.existsSync(path.join(studio, "src/compositions/index.ts"))) {
  console.error(`No encontré ${studio}/src/compositions/index.ts. ¿Es un clon de motion-architect?`);
  process.exit(1);
}

// 1. Copiar los archivos del reel.
fs.cpSync(path.join(aqui, "reel"), studio, { recursive: true });
console.log("Copiado reel/ en studio/");

const cambia = (rel, f) => {
  const archivo = path.join(studio, rel);
  const antes = fs.readFileSync(archivo, "utf8");
  const despues = f(antes);
  if (despues !== antes) {
    fs.writeFileSync(archivo, despues);
    console.log(`Actualizado ${rel}`);
  } else {
    console.log(`Sin cambios ${rel}`);
  }
};

// 2. Registrar el reel, la portada y la imagen del repo.
cambia("src/compositions/index.ts", (t) => {
  if (t.includes("AgenteWebMundo")) return t;
  const imports = [
    'import { AGENTE_WEB_DURATION, AgenteWebMundo } from "./AgenteWeb";',
    'import { ContenidoRepo, CONTENIDO_REPO_DURATION } from "./ContenidoRepo";',
    'import { Portada, PORTADA_DURATION } from "./Portada";',
  ].join("\n");
  const entradas = `  {
    id: "AgenteWebMundo",
    component: AgenteWebMundo,
    durationInFrames: AGENTE_WEB_DURATION,
    formats: ["vertical"],
  },
  {
    id: "Portada",
    component: Portada,
    durationInFrames: PORTADA_DURATION,
    formats: ["vertical"],
  },
  {
    id: "ContenidoRepo",
    component: ContenidoRepo,
    durationInFrames: CONTENIDO_REPO_DURATION,
    formats: ["landscape"],
  },
`;
  const conImports = t.replace(/(import \{ Demo, DEMO_DURATION \} from "\.\/Demo";)/, `$1\n${imports}`);
  return conImports.replace(/\n\] as const satisfies/, `\n${entradas}] as const satisfies`);
});

// 2b. Registrar la versión 2, también si la v1 ya estaba instalada.
cambia("src/compositions/index.ts", (t) => {
  if (t.includes("AgenteWebMundoV2")) return t;
  const entrada = `  {
    id: "AgenteWebMundoV2",
    component: AgenteWebMundoV2,
    durationInFrames: AGENTE_WEB_DURATION,
    formats: ["vertical"],
  },
`;
  return t
    .replace(/(import \{[^}]*\} from "\.\/AgenteWeb";)/, '$1\nimport { AgenteWebMundoV2 } from "./AgenteWebV2";')
    .replace(/\n\] as const satisfies/, `\n${entrada}] as const satisfies`);
});

// 3. Exportar el Orbe con los demás componentes.
cambia("src/components/index.ts", (t) =>
  t.includes("./Orbe") ? t : `${t.trimEnd()}\nexport { Orbe } from "./Orbe";\n`,
);

// 4. Fuentes de la marca: JetBrains Mono en títulos y Open Sans en texto.
cambia("src/brand/brand.ts", (t) =>
  t
    .replace(/@remotion\/google-fonts\/BricolageGrotesque/, "@remotion/google-fonts/JetBrainsMono")
    .replace(/@remotion\/google-fonts\/Geist"/, '@remotion/google-fonts/OpenSans"')
    .replace('loadBody("normal", { weights: ["400", "500", "600"]', 'loadBody("normal", { weights: ["400", "600", "700"]'),
);

// 5. El reel usa findLastIndex, que llegó en ES2023.
cambia("tsconfig.json", (t) => t.replace('"lib": ["DOM", "ES2022"]', '"lib": ["DOM", "ES2023"]'));

console.log(`
Listo. Sigue con:
  cd ${path.relative(process.cwd(), studio) || "."}
  npm ci
  npx tsc --noEmit
  npx remotion render src/index.ts AgenteWebMundo-vertical out/mundo-bruto.mp4
  py -3 herramientas/tema.py brasa
  npx remotion render src-brasa/index.ts AgenteWebMundo-vertical out/brasa-bruto.mp4`);

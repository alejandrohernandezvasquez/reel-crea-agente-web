// SPDX-License-Identifier: MIT
import { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { camara, FIJO } from "./comun";
import { CLIC_PUBLICAR, FASES } from "./Escenas5a8";
import {
  av,
  BLANCO,
  type Camara,
  dibujaEsfera,
  dibujaPagina,
  Lienzo,
  lim,
  type Pagina,
  type RGB,
  TURQUESA,
  type V3,
  VIOLETA3,
} from "./mundo3d";
import { cuando, ESCENAS } from "./tiempos";

const W = 1080;
const H = 1920;
const r = (s: string, a = 0, b = 1) => a + random(s) * (b - a);
const ARRIBA: V3 = [0, 1, 0];

// ---------- Páginas de cada mundo, calculadas una sola vez ----------
const PASILLO: (Pagina & { lado: number; i: number })[] = [];
for (let i = 0; i < 24; i++)
  for (const lado of [-1, 1])
    for (let fila = -2; fila <= 2; fila++) {
      const k = `p${i}${lado}${fila}`;
      PASILLO.push({
        lado,
        i,
        centro: [lado * 560, fila * 430 + 60, i * 400 + 260],
        u: [0, 0, -lado],
        v: ARRIBA,
        w: 350,
        h: 390,
        tono: Math.floor(r(k, 0, 6)),
        forma: Math.floor(r(`${k}f`, 0, 3)),
        azar: r(`${k}a`),
      });
    }

const inclinada = (k: string, max: number): Pick<Pagina, "u" | "v"> => {
  const g = r(`${k}g`, -max, max);
  const c = r(`${k}c`, -max * 0.5, max * 0.5);
  const u: V3 = [Math.cos(g), 0, Math.sin(g)];
  return { u, v: [-Math.sin(g) * Math.sin(c), Math.cos(c), Math.cos(g) * Math.sin(c)] };
};

const CIUDAD: Pagina[] = Array.from({ length: 300 }, (_, i) => {
  const k = `c${i}`;
  const lado = i % 2 ? 1 : -1;
  const ancho = r(`${k}w`, 210, 380);
  return {
    centro: [lado * r(`${k}x`, 470, 1250), r(`${k}y`, -1700, 1500), r(`${k}z`, 650, 4600)] as V3,
    ...inclinada(k, 0.5),
    w: ancho,
    h: ancho * r(`${k}h`, 0.68, 1.15),
    tono: Math.floor(r(`${k}t`, 0, 6)),
    forma: Math.floor(r(`${k}f`, 0, 3)),
    azar: r(`${k}a`),
  };
}).sort((a, b) => b.centro[2] - a.centro[2]);

const NUBE: Pagina[] = Array.from({ length: 330 }, (_, i) => {
  const k = `n${i}`;
  const ang = i * 2.39996; // ángulo áureo: reparte sin huecos ni montones
  const rad = 330 + Math.sqrt(i / 330) * 1900;
  const ancho = r(`${k}w`, 190, 330);
  return {
    centro: [Math.cos(ang) * rad * 0.85, Math.sin(ang) * rad * 1.5, r(`${k}z`, 1300, 3600)] as V3,
    ...inclinada(k, 0.4),
    w: ancho,
    h: ancho * r(`${k}h`, 0.66, 1.1),
    tono: Math.floor(r(`${k}t`, 0, 6)),
    forma: Math.floor(r(`${k}f`, 0, 3)),
    azar: r(`${k}a`),
  };
}).sort((a, b) => b.centro[2] - a.centro[2]);
// Cada página se une con su vecina más cercana.
const UNIONES: [V3, V3][] = NUBE.filter((_, i) => i % 2 === 0).map((a) => {
  const d = (b: Pagina) => Math.hypot(...a.centro.map((x, k) => x - b.centro[k]));
  const b = NUBE.filter((x) => x !== a).reduce((m, x) => (d(x) < d(m) ? x : m));
  return [a.centro, b.centro];
});

const niebla = (z: number, lejos: number) => lim(1.12 - z / lejos) * lim((z - 90) / 260);

/** Estela de luz que sigue un camino en 3D. */
const estela = (l: Lienzo, camino: (t: number) => V3, t: number, alfa: number) => {
  const pts = Array.from({ length: 26 }, (_, i) => camino(t - 25 + i));
  for (let i = 1; i < pts.length; i++) l.linea([pts[i - 1], pts[i]], i > 16 ? TURQUESA : VIOLETA3, alfa * (i / 25) ** 1.5, 11);
  const c = l.proyecta(pts[25]);
  if (c) l.punto(c, BLANCO, TURQUESA, lim((10 * l.cam.f) / c[2], 4, 16));
};

type Pinta = (ctx: CanvasRenderingContext2D, t: number, alfa: number) => void;
const base: Camara = { x: 0, y: 0, z: 0, giro: 0, cabeceo: 0, f: 900, cy: 820 };

// ---------- 1 y 2 · Pasillo de sitios sin atender ----------
const pasillo: Pinta = (ctx, t, alfa) => {
  const ini2 = ESCENAS[1].inicio;
  // Los sitios quedan sin atender en la escena 1 y se encienden cuando llega el agente, en la 2.
  const contesta = ini2 + cuando(2, "Con");
  const z = t * 5.5 + 90 * av(t, contesta, 40);
  const l = new Lienzo(ctx, W, { ...base, z, x: Math.sin(t / 70) * 70, giro: Math.sin(t / 90) * 0.05 });
  for (const p of [...PASILLO].sort((a, b) => b.centro[2] - a.centro[2])) {
    const d = p.centro[2] - z;
    if (d < -200) continue;
    const arma = av(t, p.i * 4 - 46 + p.azar * 26, 34);
    // La respuesta sale del celular como una onda que enciende los sitios.
    const onda = av(t, contesta + lim(d, 0) / 170 + p.azar * 6, 12);
    const llena = onda;
    dibujaPagina(l, p, { arma, llena: llena * 0.95, chat: llena, alfa: alfa * niebla(d, 5200), chispa: d < 2600 });
  }
  const camZ = (q: number) => q * 5.5 + 90 * av(q, contesta, 40);
  estela(l, (q) => [Math.sin(q / 17) * 300, -330 + Math.cos(q / 23) * 190, camZ(q) + 820], t, alfa);
};

// ---------- 3 · Ciudad de sitios que toma el color de cada negocio ----------
const NEGOCIO: RGB[] = [[47, 147, 179], [224, 132, 52], [124, 92, 224]];
const ciudad: Pinta = (ctx, t, alfa) => {
  const cambios = ["consultorio", "cafetería", "gimnasio"].map((x) => cuando(3, x) - 8);
  const i = cambios.findLastIndex((c) => t >= c);
  const l = new Lienzo(ctx, W, { ...base, z: t * 2.4, y: -420 + t * 1.7, giro: Math.sin(t / 110) * 0.06, cabeceo: 0.03 });
  for (const p of CIUDAD) {
    const d = p.centro[2] - l.cam.z;
    const orden = Math.abs(p.centro[1] - l.cam.y) / 130 + p.azar * 8;
    const llena = i < 0 ? 0 : av(t, cambios[i] + orden, 12);
    const previo = i > 0 ? 1 - av(t, cambios[i] + orden - 5, 5) : 0;
    dibujaPagina(l, p, {
      arma: av(t, -14 + p.azar * 34, 30),
      llena: Math.max(llena, previo) * 0.95,
      chat: llena,
      alfa: alfa * niebla(d, 5000),
      tono: NEGOCIO[llena > 0 ? i : Math.max(0, i - 1)],
      chispa: i < 0,
    });
  }
  estela(l, (q) => [Math.sin(q / 19) * 560, -420 + q * 1.7 + Math.cos(q / 27) * 620, q * 2.4 + 1000], t, alfa);
};

// ---------- 4, 6, 7 y 8 · Nube de sitios conectados ----------
const nube =
  (o: { z0: number; z1: number; dur: number; onda: number; quieta?: boolean; fuerza?: number; domo?: boolean }): Pinta =>
  (ctx, t, alfaBase) => {
    const alfa = alfaBase * (o.fuerza ?? 1);
    const z = interpolate(t, [0, o.dur], [o.z0, o.z1], { ...FIJO, easing: camara });
    const l = new Lienzo(ctx, W, { ...base, z, cy: 760, giro: Math.sin(t / 120) * 0.08, x: Math.sin(t / 100) * 120 });
    UNIONES.forEach(([a, b], i) => l.linea([a, b], i % 3 ? TURQUESA : VIOLETA3, alfa * 0.42, 2, o.quieta ? 1 : av(t, o.onda + i * 0.16, 16)));
    for (const p of NUBE) {
      const d = p.centro[2] - z;
      const lejos = Math.hypot(p.centro[0], p.centro[1]);
      const llena = av(t, o.onda + lejos / 62 + p.azar * 5, 12);
      dibujaPagina(l, p, { arma: o.quieta ? 1 : av(t, p.azar * 22 - 8, 26), llena: llena * 0.95, chat: llena, alfa: alfa * niebla(d, 6400), chispa: !o.quieta });
    }
    if (o.domo) dibujaEsfera(l, [0, 40, 2300 + z], 1250, t / 90, av(t, 10, 60), TURQUESA, alfaBase * 0.55);
  };

// ---------- 5 · El agente se construye ----------
const fase = (i: number) => FASES[i][1];
const construccion: Pinta = (ctx, t, alfa) => {
  const publica = CLIC_PUBLICAR + 4;
  const llena = av(t, publica, 18);
  // Alrededor, los demás sitios esperan en wireframe y se encienden al publicar.
  const lf = new Lienzo(ctx, W, { ...base, z: 500 + t * 1.1, cy: 795, giro: Math.sin(t / 130) * 0.05 });
  for (const p of NUBE) {
    const d = p.centro[2] - lf.cam.z;
    const on = av(t, publica + Math.hypot(p.centro[0], p.centro[1]) / 95, 10);
    dibujaPagina(lf, p, { arma: 1, llena: on * 0.95, chat: on, alfa: alfa * niebla(d, 5200) * (0.3 + 0.6 * on) });
  }
  const l = new Lienzo(ctx, W, { ...base, cy: 795, cabeceo: 0.09, y: 95 });
  const giro = interpolate(t, [0, publica, publica + 24], [-0.62, 0.3, 0], { ...FIJO, easing: camara });
  const c = Math.cos(giro), s = Math.sin(giro);
  const K = 0.88;
  const M = (x: number, y: number, z: number): V3 => [(x * c + z * s) * K - 8, y * K + 150, 1060 + (x * s - z * c) * K];
  const caja = (x: number, y: number, w: number, h: number, z: number): V3[] => [M(x, y, z), M(x + w, y, z), M(x + w, y - h, z), M(x, y - h, z)];
  const cierra = (q: V3[]) => [...q, q[0]];

  // 0 Taller: la mesa de trabajo
  const piso = av(t, fase(0) - 12, 34);
  for (let i = -5; i <= 5; i++) {
    const p = lim(piso * 1.5 - Math.abs(i) * 0.09);
    l.linea([M(i * 130, -345, 420), M(i * 130, -345, -650)], VIOLETA3, alfa * 0.5, 1.8, p);
    l.linea([M(-650, -345, i * 107 - 115), M(650, -345, i * 107 - 115)], VIOLETA3, alfa * 0.5, 1.8, p);
  }
  // 6 Guardar: versiones detrás del sitio
  for (let i = 3; i >= 1; i--) l.linea(cierra(caja(-430, 310, 860, 620, -i * 85)), VIOLETA3, alfa * (0.95 - i * 0.2), 2.4, av(t, fase(6) + i * 4, 14), true);
  // 1 Ruta: el sitio
  const sitio: Pagina = { centro: M(0, 0, 0), u: [c, 0, s], v: ARRIBA, w: 860 * K, h: 620 * K, tono: 1, forma: 1, azar: 0 };
  dibujaPagina(l, sitio, { arma: av(t, fase(1), 44), llena, chat: 0, alfa, chispa: true, grosor: 3 });
  // 2 Cuentas: tres servicios que se conectan al sitio
  [210, 0, -210].forEach((y, i) => {
    const p = av(t, fase(2) + i * 4, 12);
    const q = caja(-575, y + 50, 100, 100, 130);
    l.relleno(q, [9, 18, 34], alfa * 0.85 * p);
    l.linea(cierra(q), VIOLETA3, alfa, 3, p, true);
    l.linea([M(-475, y, 130), M(-452, y, 60), M(-430, y * 0.6, 0)], TURQUESA, alfa, 2.6, av(t, fase(2) + 10 + i * 4, 12), true);
    if (p > 0.9) {
      const g = l.proyecta(M(-525, y, 130));
      if (g) l.punto(g, BLANCO, t > fase(2) + 22 ? TURQUESA : VIOLETA3, 8);
    }
  });
  // 3 Entrevista: el panel del chat recibe la información
  const panel = av(t, fase(3), 24);
  const pq = caja(60, 290, 400, 500, 200);
  l.relleno(pq, [13, 28, 46], alfa * (0.82 + 0.16 * llena) * panel);
  l.linea(cierra(pq), TURQUESA, alfa, 4, panel, true);
  const cab = caja(60, 290, 400, 78, 200);
  l.relleno(cab, [23, 72, 112], alfa * (0.35 + 0.65 * llena) * panel);
  l.linea([cab[3], cab[2]], TURQUESA, alfa, 2.6, av(t, fase(3) + 10, 12));
  ["servicios", "precios", "horarios"].forEach((w, i) => {
    const en = cuando(5, w);
    const p = av(t, en, 14);
    const queda = 1 - av(t, fase(5) - 4, 8);
    const x = -700 + (90 + 700) * p;
    const q = caja(x, 180 - i * 72, 300 - i * 40, 44, 205);
    l.relleno(q, TURQUESA, alfa * 0.3 * lim(p * 3) * queda);
    l.linea(cierra(q), TURQUESA, alfa * lim(p * 3) * queda, 2.6);
  });
  // 5 Prueba: la primera conversación
  const burbuja = (x: number, y: number, w: number, h: number, en: number, color: RGB) => {
    const p = av(t, en, 12);
    const q = caja(x, y, w, h, 212);
    l.relleno(q, color, alfa * p * (0.45 + 0.55 * llena));
    l.linea(cierra(q), BLANCO, alfa * 0.9, 2.6, p, true);
    for (let k = 0; k < h / 34 - 1; k++) l.linea([M(x + 24, y - 30 - k * 32, 214), M(x + w - 34 - (k % 2) * 60, y - 30 - k * 32, 214)], BLANCO, alfa * 0.85, 5, av(t, en + 5 + k * 3, 9));
  };
  burbuja(200, 185, 235, 66, fase(5), [35, 103, 163]);
  burbuja(85, 95, 285, 132, fase(5) + 13, [52, 78, 112]);
  // 4 Conectar: el orbe y su cable
  const orbe = av(t, fase(4), 34);
  const R = 98;
  const oc = M(412, -212, 250);
  l.linea([M(430, -120, 0), M(540, -60, 90), M(560, -140, 200), oc], TURQUESA, alfa, 4, av(t, fase(4) - 4, 20), true);
  if (llena > 0) {
    const g = l.proyecta(oc);
    if (g) {
      const rr = (R * 900) / g[2];
      const gr = ctx.createRadialGradient(g[0] - rr * 0.35, g[1] - rr * 0.45, 0, g[0], g[1], rr * 1.15);
      gr.addColorStop(0, `rgba(217,251,255,${llena * alfa})`);
      gr.addColorStop(0.35, `rgba(79,195,207,${llena * alfa})`);
      gr.addColorStop(1, `rgba(35,103,163,${llena * alfa})`);
      ctx.fillStyle = gr;
      ctx.beginPath();
      ctx.arc(g[0], g[1], rr, 0, 7);
      ctx.fill();
    }
  }
  dibujaEsfera(l, oc, R, t / 26, orbe, TURQUESA, alfa * (1 - 0.6 * llena));
  const globo: V3[] = ([[-52, 38], [52, 38], [52, -22], [-8, -22], [-32, -50], [-32, -22], [-52, -22], [-52, 38]] as const).map(([x, y]) => [oc[0] + x * c * 0.83, oc[1] + y * 0.83, oc[2] + x * s * 0.83]);
  if (llena > 0) l.relleno(globo, BLANCO, alfa * llena);
  l.linea(globo, BLANCO, alfa, 4, av(t, fase(4) + 16, 18), true);
  // 7 Publicar: una onda sale del sitio
  [0, 7, 14].forEach((ret) => {
    const p = av(t, publica + ret, 30);
    if (p <= 0 || p >= 1) return;
    const aro = Array.from({ length: 49 }, (_, k): V3 => M(Math.cos((k / 48) * 2 * Math.PI) * 1500 * p, -345, Math.sin((k / 48) * 2 * Math.PI) * 900 * p));
    for (let k = 1; k < aro.length; k++) l.linea([aro[k - 1], aro[k]], TURQUESA, alfa * (1 - p), 6);
  });
};

// ---------- Orden ----------
type Tramo = { de: number; a: number; origen: number; pinta: Pinta; velo: number };
const fin = (n: number) => ESCENAS[n - 1].inicio + ESCENAS[n - 1].largo;
const ini = (n: number) => ESCENAS[n - 1].inicio;
const tramo = (de: number, a: number, pinta: Pinta, velo: number): Tramo => ({ de: ini(de), a: fin(a), origen: ini(de), pinta, velo });
const TRAMOS: Tramo[] = [
  tramo(1, 2, pasillo, 0.3),
  tramo(3, 3, ciudad, 0.2),
  tramo(4, 4, nube({ z0: 900, z1: -700, dur: 120, onda: cuando(4, "crea-agente-web") }), 0.72),
  tramo(5, 5, construccion, 0),
  tramo(6, 6, nube({ z0: -300, z1: 300, dur: 333, onda: 9999, quieta: true, fuerza: 0.8, domo: true }), 0.45),
  tramo(7, 7, nube({ z0: 300, z1: 800, dur: 340, onda: 9999, quieta: true, fuerza: 0.8 }), 0.4),
  tramo(8, 8, nube({ z0: 900, z1: -900, dur: 420, onda: 14, quieta: true, fuerza: 0.85 }), 0.72),
];
const CRUCE = 12;

export const Mundo: React.FC = () => {
  const frame = useCurrentFrame();
  const ref = useRef<HTMLCanvasElement>(null);
  const alfaDe = (x: Tramo) => {
    const entra = x.de === 0 ? 1 : lim((frame - x.de) / CRUCE);
    const sale = x.a >= fin(8) ? 1 : 1 - lim((frame - x.a) / CRUCE);
    return frame < x.de || frame > x.a + CRUCE ? 0 : Math.min(entra, sale);
  };
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    for (const x of TRAMOS) {
      const a = alfaDe(x);
      if (a > 0) x.pinta(ctx, frame - x.origen, a);
    }
  });
  const velo = TRAMOS.reduce((s, x) => s + x.velo * alfaDe(x), 0);
  return (
    <AbsoluteFill>
      <canvas ref={ref} width={W} height={H} style={{ width: W, height: H }} />
      {/* Oscurece el centro y la franja de subtítulos para que el texto siga leyéndose. */}
      <AbsoluteFill style={{ background: `radial-gradient(62% 40% at 50% 40%, rgba(6,10,20,${lim(velo) * 1.25}) 0%, rgba(6,10,20,${lim(velo)}) 45%, transparent 100%)` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,10,20,0.55) 0%, transparent 14%, transparent 60%, rgba(6,10,20,0.78) 67%, rgba(6,10,20,0.78) 72%, rgba(6,10,20,0.3) 82%, rgba(6,10,20,0.6) 100%)" }} />
    </AbsoluteFill>
  );
};

// SPDX-License-Identifier: MIT
// Motor mínimo de wireframe en 3D sobre canvas 2D. Todo depende del cuadro: nada de relojes.

export type V3 = [number, number, number];
export type RGB = [number, number, number];
export type Camara = { x: number; y: number; z: number; giro: number; cabeceo: number; f: number; cy: number };

export const TURQUESA: RGB = [79, 195, 207];
export const VIOLETA3: RGB = [167, 139, 250];
const NOCHE: RGB = [6, 10, 20];
export const BLANCO: RGB = [235, 250, 255];
/** Colores de las páginas ya construidas: los del banner más un cálido para que resalten. */
export const TONOS: RGB[] = [
  [79, 195, 207],
  [48, 124, 196],
  [124, 92, 224],
  [194, 72, 140],
  [240, 138, 75],
  [52, 211, 153],
];

export const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`;
export const lim = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Avance 0→1 con salida suave entre dos cuadros. */
export const av = (frame: number, en: number, dur: number) => 1 - (1 - lim((frame - en) / dur)) ** 3;
export const mezcla = (a: RGB, b: RGB, p: number): RGB => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * p) as RGB;

const CERCA = 60;

export class Lienzo {
  constructor(
    readonly ctx: CanvasRenderingContext2D,
    readonly w: number,
    readonly cam: Camara,
  ) {}

  /** Devuelve x, y en pantalla y profundidad, o null si queda detrás de la cámara. */
  proyecta([px, py, pz]: V3): V3 | null {
    const { x, y, z, giro, cabeceo, f, cy } = this.cam;
    const dx = px - x, dy = py - y, dz = pz - z;
    const cg = Math.cos(giro), sg = Math.sin(giro);
    const x1 = dx * cg - dz * sg, z1 = dx * sg + dz * cg;
    const cp = Math.cos(cabeceo), sp = Math.sin(cabeceo);
    const y1 = dy * cp - z1 * sp, z2 = dy * sp + z1 * cp;
    if (z2 < CERCA) return null;
    return [this.w / 2 + (f * x1) / z2, cy - (f * y1) / z2, z2];
  }

  /** Línea quebrada. Con `p` menor que 1 se dibuja solo esa parte y deja una chispa en la punta. */
  linea(pts: V3[], color: RGB, alfa: number, grosor = 2, p = 1, chispa = false) {
    if (p <= 0 || alfa <= 0.01) return;
    const { ctx } = this;
    const largos = pts.slice(1).map((b, i) => Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1], b[2] - pts[i][2]));
    let resta = largos.reduce((a, b) => a + b, 0) * lim(p);
    const s: V3[] = [];
    const a0 = this.proyecta(pts[0]);
    if (!a0) return;
    s.push(a0);
    for (let i = 0; i < largos.length && resta > 0; i++) {
      const q = Math.min(1, resta / (largos[i] || 1));
      const b = this.proyecta([0, 1, 2].map((k) => pts[i][k] + (pts[i + 1][k] - pts[i][k]) * q) as V3);
      if (!b) break;
      s.push(b);
      resta -= largos[i];
    }
    if (s.length < 2) return;
    const esc = lim(this.cam.f / s[0][2], 0.25, 1.6);
    ctx.beginPath();
    s.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.strokeStyle = rgba(color, alfa * 0.2);
    ctx.lineWidth = grosor * esc * 5;
    ctx.stroke();
    ctx.strokeStyle = rgba(color, alfa);
    ctx.lineWidth = Math.max(1.1, grosor * esc);
    ctx.stroke();
    if (chispa && p < 1) this.punto(s[s.length - 1], BLANCO, color, 7 * esc);
  }

  punto([x, y]: V3 | [number, number], centro: RGB, halo: RGB, r: number) {
    const { ctx } = this;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 5);
    g.addColorStop(0, rgba(halo, 0.9));
    g.addColorStop(0.35, rgba(halo, 0.3));
    g.addColorStop(1, rgba(halo, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 5, 0, 7);
    ctx.fill();
    ctx.fillStyle = rgba(centro, 1);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fill();
  }

  relleno(pts: V3[], color: RGB, alfa: number) {
    if (alfa <= 0.01) return;
    const s = pts.map((p) => this.proyecta(p));
    if (s.some((p) => !p)) return;
    this.ctx.beginPath();
    (s as V3[]).forEach(([x, y], i) => (i ? this.ctx.lineTo(x, y) : this.ctx.moveTo(x, y)));
    this.ctx.closePath();
    this.ctx.fillStyle = rgba(color, alfa);
    this.ctx.fill();
  }
}

// ---------- Páginas ----------
export type Pagina = { centro: V3; u: V3; v: V3; w: number; h: number; tono: number; forma: number; azar: number };
type Pieza = { r: [number, number, number, number]; t: "marco" | "barra" | "tono" | "texto" | "tarjeta" };

const FORMAS: Pieza[][] = [
  [
    { r: [0, 0, 1, 1], t: "marco" },
    { r: [0, 0, 1, 0.09], t: "barra" },
    { r: [0.07, 0.15, 0.86, 0.32], t: "tono" },
    { r: [0.07, 0.53, 0.6, 0.045], t: "texto" },
    { r: [0.07, 0.61, 0.42, 0.03], t: "texto" },
    { r: [0.07, 0.7, 0.4, 0.22], t: "tarjeta" },
    { r: [0.53, 0.7, 0.4, 0.22], t: "tarjeta" },
  ],
  [
    { r: [0, 0, 1, 1], t: "marco" },
    { r: [0, 0, 1, 0.09], t: "barra" },
    { r: [0.07, 0.17, 0.4, 0.05], t: "texto" },
    { r: [0.07, 0.26, 0.34, 0.03], t: "texto" },
    { r: [0.07, 0.34, 0.24, 0.07], t: "tono" },
    { r: [0.53, 0.16, 0.4, 0.34], t: "tono" },
    { r: [0.07, 0.58, 0.86, 0.34], t: "tarjeta" },
  ],
  [
    { r: [0, 0, 1, 1], t: "marco" },
    { r: [0, 0, 1, 0.09], t: "barra" },
    { r: [0.2, 0.16, 0.6, 0.05], t: "texto" },
    { r: [0.07, 0.28, 0.26, 0.28], t: "tarjeta" },
    { r: [0.37, 0.28, 0.26, 0.28], t: "tono" },
    { r: [0.67, 0.28, 0.26, 0.28], t: "tarjeta" },
    { r: [0.07, 0.64, 0.86, 0.28], t: "tono" },
  ],
];

const enPagina = (p: Pagina, a: number, b: number, fuera = 0): V3 => {
  const x = (a - 0.5) * p.w, y = (0.5 - b) * p.h;
  const n: V3 = [p.u[1] * p.v[2] - p.u[2] * p.v[1], p.u[2] * p.v[0] - p.u[0] * p.v[2], p.u[0] * p.v[1] - p.u[1] * p.v[0]];
  return [0, 1, 2].map((k) => p.centro[k] + p.u[k] * x + p.v[k] * y - n[k] * fuera) as V3;
};

/**
 * Dibuja una página. `arma` 0→1 traza el wireframe pieza por pieza, `llena` 0→1 le pone color
 * y `chat` 0→1 le instala el globo del agente.
 */
export const dibujaPagina = (
  l: Lienzo,
  p: Pagina,
  o: { arma: number; llena: number; chat: number; alfa: number; color?: RGB; tono?: RGB; chispa?: boolean; grosor?: number },
) => {
  const c = l.proyecta(p.centro);
  if (!c || o.alfa <= 0.01 || o.arma <= 0) return;
  const radio = (l.cam.f * Math.hypot(p.w, p.h)) / 2 / c[2];
  if (c[0] < -radio || c[0] > l.w + radio || c[1] < -radio || c[1] > l.ctx.canvas.height + radio) return;
  const tono = o.tono ?? TONOS[p.tono];
  const linea = o.color ?? (p.azar > 0.6 ? VIOLETA3 : TURQUESA);
  const piezas = FORMAS[p.forma];
  piezas.forEach(({ r, t }, i) => {
    const e = lim((o.arma * 1.35 - (i / piezas.length)) / 0.35);
    if (e <= 0) return;
    const [x, y, w, h] = r;
    const q = [enPagina(p, x, y), enPagina(p, x + w, y), enPagina(p, x + w, y + h), enPagina(p, x, y + h)];
    // Lo lejano se oscurece en vez de transparentarse: así no se enciman páginas a medias.
    const f = o.llena * lim(o.alfa * 3);
    const luz = (k: RGB) => mezcla(NOCHE, k, lim(o.alfa));
    if (t === "marco") l.relleno(q, luz(mezcla([9, 18, 34], [240, 247, 250], o.llena)), lim(o.alfa * (1 + 2 * o.llena)) * (0.6 + 0.4 * o.llena));
    else if (t === "tono") l.relleno(q, luz(tono), f);
    else if (t === "barra") l.relleno(q, luz(mezcla(tono, [10, 25, 45], 0.75)), f);
    else if (t === "texto") l.relleno(q, luz([96, 116, 136]), f);
    else l.relleno(q, luz([213, 226, 234]), f);
    l.linea([...q, q[0]], linea, o.alfa * (1 - 0.75 * o.llena) * (t === "marco" ? 1 : 0.75), o.grosor ?? 2, e, o.chispa);
  });
  if (o.chat > 0) {
    const g = l.proyecta(enPagina(p, 0.83, 0.86, 6));
    if (g) l.punto(g, BLANCO, TURQUESA, lim(((l.cam.f * p.w) / g[2]) * 0.05 * (0.8 + 0.2 * o.chat), 1.5, 30));
  }
};

// ---------- Esfera ----------
export const dibujaEsfera = (l: Lienzo, c: V3, r: number, giro: number, p: number, color: RGB, alfa: number) => {
  const N = 28;
  const pt = (lat: number, lon: number): V3 => [
    c[0] + r * Math.cos(lat) * Math.cos(lon + giro),
    c[1] + r * Math.sin(lat),
    c[2] + r * Math.cos(lat) * Math.sin(lon + giro),
  ];
  const trazos: V3[][] = [];
  for (let i = -3; i <= 3; i++) trazos.push(Array.from({ length: N + 1 }, (_, k) => pt((i * Math.PI) / 8, (k / N) * 2 * Math.PI)));
  for (let i = 0; i < 8; i++) trazos.push(Array.from({ length: N / 2 + 1 }, (_, k) => pt(-Math.PI / 2 + (k / (N / 2)) * Math.PI, (i * Math.PI) / 4)));
  trazos.forEach((t, i) => l.linea(t, color, alfa, 2.2, lim(p * 1.6 - (i / trazos.length) * 0.6), true));
};

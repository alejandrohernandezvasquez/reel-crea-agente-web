"""Compone la música y los sonidos nuevos de la versión 2, solo con numpy. Se corre desde studio/:
   py -3 herramientas/musica.py

Escribe public/music/fondo-v2.ogg, public/music/latidos-v2.json y public/sfx-v2/*.ogg.
Cada escena lleva un número entero de golpes, así que todo cambio de escena cae en uno.
El azar tiene semilla fija: cada corrida da la misma pista.
"""
import hashlib
import json
import math
import re
import subprocess
import tempfile
import wave
from pathlib import Path

import numpy as np

SR, FPS, BPM = 48000, 30, 100
ENTRADA, AIRE, FINAL = 6, 12, 66  # los mismos de tiempos.ts
BAJO_LA_VOZ = 19  # LU
azar = np.random.default_rng(2026)
VOZ, MUSICA, SFX = Path("public/voz"), Path("public/music"), Path("public/sfx-v2")

# ---------- Tiempos: la misma cuenta que tiempos.ts ----------
duraciones = list(json.loads((VOZ / "duraciones.json").read_text("utf-8")).values())
captions = [json.loads((VOZ / f"captions-escena-0{i + 1}.json").read_text("utf-8")) for i in range(8)]
inicio, largo = [], []
for i, s in enumerate(duraciones):
    inicio.append(sum(largo))
    largo.append(math.ceil(s * FPS) + ENTRADA + (FINAL if i == 7 else AIRE))
TOTAL = sum(largo)


def limpia(s):
    return re.sub(r"[^\w-]", "", s.lower())


def cuando(escena, palabra, n=1):
    """Cuadro del reel completo en que se dice la palabra."""
    halladas = [c for c in captions[escena - 1] if limpia(c["text"]) == limpia(palabra)]
    return inicio[escena - 1] + ENTRADA + math.floor(halladas[n - 1]["startMs"] / 1000 * FPS + 0.5)


CAE, CON, CREA = cuando(2, "otra"), cuando(2, "Con"), cuando(4, "crea-agente-web")
SI, CALLA = cuando(5, "sí"), cuando(5, "publica")
FASES = [cuando(5, "fases") + 4, cuando(5, "camino") - 8, cuando(5, "te", 2) - 6, cuando(5, "sobre"),
         cuando(5, "conecta"), cuando(5, "pruebas"), cuando(5, "computadora") + 18, CALLA]

# ---------- Síntesis ----------
N = round(TOTAL / FPS * SR)
capas = {k: np.zeros((N, 2)) for k in ("colchon", "bajo", "arpegio", "bateria")}
hz = lambda midi: 440 * 2 ** ((midi - 69) / 12)


def pon(capa, cuadro, onda, vol=1.0, pan=0.0):
    a = round(cuadro / FPS * SR)
    onda = onda[: max(0, N - a)]
    capas[capa][a:a + len(onda), 0] += onda * vol * math.sqrt((1 - pan) / 2)
    capas[capa][a:a + len(onda), 1] += onda * vol * math.sqrt((1 + pan) / 2)


def rampa(n, sube, baja):
    e = np.ones(n)
    a, b = min(n, round(sube * SR)), min(n, round(baja * SR))
    e[:a] *= 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, a))
    e[n - b:] *= 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, b))
    return e


def eje(seg):
    return np.arange(round(seg * SR)) / SR


def colchon(midi, seg, brillo):
    """Acorde sostenido: armónicos suaves con dos voces apenas desafinadas."""
    t = eje(seg + 0.7)
    onda = sum(np.sin(2 * np.pi * hz(midi) * d * k * t + azar.uniform(0, 6.28)) * math.exp(-k / brillo) / k
               for k in range(1, 9) for d in (0.9975, 1.0025))
    return onda * rampa(len(t), 0.35, 0.8)


def pulsada(midi, seg=0.55):
    """Nota corta del arpegio, tipo marimba."""
    t = eje(seg)
    f = hz(midi)
    return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) * np.exp(-t * 14)
            + 0.18 * np.sin(8 * np.pi * f * t) * np.exp(-t * 30)) * np.exp(-t * 7.5) * rampa(len(t), 0.003, 0.05)


def bajo(midi, seg):
    # Los armónicos hacen que el bajo se note también en la bocina de un teléfono.
    t = eje(seg)
    f = hz(midi)
    return np.tanh(1.5 * (np.sin(2 * np.pi * f * t) + 0.45 * np.sin(4 * np.pi * f * t) + 0.2 * np.sin(6 * np.pi * f * t))) \
        * np.exp(-t * 2.4) * rampa(len(t), 0.006, 0.06)


def bombo():
    t = eje(0.32)
    return np.sin(2 * np.pi * (48 * t + 80 / 32 * (1 - np.exp(-32 * t)))) * np.exp(-t * 11) * rampa(len(t), 0.002, 0.04)


def filtra(x, ganancia):
    """Filtro por FFT: ganancia(f) da el volumen de cada frecuencia."""
    n = len(x) + SR // 2
    f = np.fft.rfftfreq(n, 1 / SR)
    g = ganancia(f)
    return np.fft.irfft(np.fft.rfft(x, n, axis=0) * (g if x.ndim == 1 else g[:, None]), n, axis=0)[: len(x)]


def platillo(seg):
    t = eje(seg)
    r = filtra(azar.standard_normal(len(t)), lambda f: 1 / (1 + (6000 / np.maximum(f, 1)) ** 4) / (1 + (f / 11000) ** 4))
    return r * np.exp(-t * 55) * rampa(len(t), 0.001, 0.01)


def palma():
    t = eje(0.22)
    r = filtra(azar.standard_normal(len(t)), lambda f: 1 / (1 + (700 / np.maximum(f, 1)) ** 4) / (1 + (f / 2600) ** 4))
    return r * np.exp(-t * 24) * rampa(len(t), 0.002, 0.03)


# ---------- Partitura ----------
AM, F, C, G = [57, 60, 64, 71], [53, 57, 60, 64], [55, 60, 64, 67], [55, 59, 62, 69]
RAIZ = {id(AM): 45, id(F): 41, id(C): 48, id(G): 43}
ACORDES = [[AM, F], [AM, F, C], [C, G, AM, F], [C, G, AM, F], [AM, F, C, G], [F, G, AM, C], [F, G, AM, C], [C, G, AM, F]]
latidos = []

for e in range(8):
    golpes = round(largo[e] / (FPS * 60 / BPM))
    paso = largo[e] / golpes
    seg = paso / FPS
    fin_golpe = golpes - 3 if e == 7 else golpes  # el acorde final suena sobre el cierre quieto
    for g in range(fin_golpe):
        q = inicio[e] + g * paso
        acorde = ACORDES[e][(g // 4) % len(ACORDES[e])]
        if e == 7 and g >= fin_golpe - 4:
            acorde = G
        raiz = RAIZ[id(acorde)]
        fases = sum(q >= f for f in FASES)
        # Cuánto suena cada capa en este golpe.
        caida = CAE <= q < CON
        espera = CALLA <= q < SI
        lleno = q >= CREA - 2 and e == 3 or e == 7 or (e == 4 and q >= SI - 2)
        nivel_bajo = [0, 0 if q < CON - 2 else 0.9, 0.8, 1.0 if lleno else 0, 0.8, 0.65, 0.65, 1.0][e]
        nivel_bat = [0, 0, 0.6, 1.0 if lleno else 0, 0.45 + 0.05 * fases, 0.4, 0.4, 0.95][e]
        nivel_arp = [0.6, 0 if q < CON - 2 else 0.6, 0.6, 1.0 if lleno else 0.3, 0.45 + 0.06 * fases, 0.45, 0.5, 1.0][e]
        if e == 4 and q >= SI - 2:
            nivel_bat, nivel_bajo, nivel_arp = 1.0, 1.0, 1.0
        if espera or caida:
            nivel_bajo = nivel_bat = nivel_arp = 0
        if g % 4 == 0:
            dura = min(4, fin_golpe - g) * seg
            tono = 0.35 if caida else 1.7 if e < 2 else 1.0
            for k, nota in enumerate(acorde):
                pon("colchon", q, colchon(nota, dura, 2.6 if lleno else 1.7), 0.075 * tono, (-0.5, 0.35, -0.2, 0.5)[k])
        if nivel_bajo:
            pon("bajo", q, bajo(raiz, seg * 0.92), 0.5 * nivel_bajo * (1 if g % 2 == 0 else 0.6))
            if lleno and g % 4 == 3:
                pon("bajo", q + paso / 2, bajo(raiz + 7, seg * 0.45), 0.3 * nivel_bajo)
        if nivel_bat:
            if lleno or g % 2 == 0:
                pon("bateria", q, bombo(), 0.75 * nivel_bat)
            if g % 2 == 1:
                pon("bateria", q, palma(), 0.3 * nivel_bat, 0.1)
            pon("bateria", q + paso / 2, platillo(0.09), 0.16 * nivel_bat, -0.25)
            if lleno:
                pon("bateria", q + paso / 4, platillo(0.05), 0.07 * nivel_bat, 0.3)
        if nivel_arp:
            notas = acorde + [acorde[1] + 12]
            partes = 4 if lleno or fases >= 4 else 2
            for k in range(partes):
                nota = notas[(g * partes + k * (3 if partes == 4 else 2)) % len(notas)] + 12
                acento = 1 if k == 0 else 0.7
                pon("arpegio", q + k * paso / partes, pulsada(nota), 0.3 * nivel_arp * acento * azar.uniform(0.9, 1.05), 0.45 * math.sin(g * 1.7 + k))
        latidos.append([round(q), round(max(0.15, nivel_bat * (1 if g % 2 == 0 else 0.7)), 2)])
    if e == 7:
        q = inicio[e] + fin_golpe * paso
        resto = (TOTAL - q) / FPS
        for k, nota in enumerate([48, 55, 60, 64, 67, 72]):
            pon("colchon", q, colchon(nota, resto, 2.2), 0.17, (-0.4, 0.4, 0, -0.3, 0.3, 0)[k])
            pon("arpegio", q + k * 2, pulsada(nota + 12, 1.6), 0.3, (-0.4, 0.4, 0, -0.3, 0.3, 0)[k])
        pon("bajo", q, bajo(36, 2.4), 0.6)
        pon("bateria", q, bombo(), 0.8)
        latidos.append([round(q), 0.8])

# Eco en el arpegio y una sala corta en todo menos bajo y bombo.
eco = round(0.45 * SR)
for vuelta, v in ((1, 0.3), (2, 0.13)):
    capas["arpegio"][eco * vuelta:] += v * capas["arpegio"][: N - eco * vuelta, ::-1] / (1 if vuelta == 1 else 1.2)
t = eje(1.5)
sala = np.stack([azar.standard_normal(len(t)) * np.exp(-t * 4.2) for _ in range(2)], 1)
sala = filtra(sala, lambda f: 1 / (1 + (f / 4200) ** 2) / (1 + (250 / np.maximum(f, 1)) ** 2))
sala /= np.sqrt((sala ** 2).sum(0))
seco = capas["colchon"] + capas["arpegio"]
n = N + len(sala)
mojado = np.fft.irfft(np.fft.rfft(seco, n, axis=0) * np.fft.rfft(sala, n, axis=0), n, axis=0)[:N]
mezcla = seco + 0.3 * mojado + capas["bajo"] + capas["bateria"]


def hueco(f):
    """Deja libre la zona donde se entiende la voz, de 1 a 4 kHz."""
    octavas = np.log2(np.maximum(f, 1) / 2000)
    return 10 ** (-5 * np.exp(-(octavas / 1.0) ** 2) / 20) / (1 + (38 / np.maximum(f, 1)) ** 4)


mezcla = filtra(mezcla, hueco)

# Los dos silencios de la historia: cae el celular, y la espera antes del "sí".
cuadros = np.arange(N) / SR * FPS
for a, b, queda in ((CAE + 10, CON - 1, 0.12), (CALLA + 6, SI - 1, 0.18)):
    mezcla *= np.interp(cuadros, [a - 5, a, b - 2, b], [1, queda, queda, 1])[:, None]

# Sube 3 dB en las pausas de la voz y sale gradual en el cierre.
habla = np.zeros(TOTAL * 10)
for e in range(8):
    for c in captions[e]:
        a = (inicio[e] + ENTRADA) * 10
        habla[int(a + c["startMs"] * 0.3) - 20: int(a + c["endMs"] * 0.3) + 50] = 1
ventana = np.hanning(81)
habla = np.convolve(habla, ventana / ventana.sum(), "same")
db = 3 * (1 - habla)
curva = 10 ** (np.interp(np.arange(N) / SR * FPS * 10, np.arange(len(db)), db) / 20)
curva *= np.clip(cuadros / 20, 0, 1) * np.cos(np.clip((cuadros - (TOTAL - 50)) / 50, 0, 1) * np.pi / 2) ** 1.5
mezcla *= curva[:, None]


# ---------- Volumen y archivos ----------
def guarda_wav(ruta, x):
    with wave.open(str(ruta), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())


def lufs(ruta):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(ruta), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8")
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)[-1])


def ogg(x, destino, calidad):
    with tempfile.TemporaryDirectory() as tmp:
        w = Path(tmp) / "x.wav"
        guarda_wav(w, x)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(w), "-c:a", "libvorbis", "-q:a", str(calidad),
                        "-map_metadata", "-1", "-fflags", "+bitexact", "-flags:a", "+bitexact", str(destino)], check=True)


MUSICA.mkdir(parents=True, exist_ok=True)
SFX.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
    w = Path(tmp) / "m.wav"
    mezcla *= 0.5 / np.abs(mezcla).max()
    guarda_wav(w, mezcla)
    voz = sum(lufs(VOZ / f"escena-0{i + 1}.wav") * d for i, d in enumerate(duraciones)) / sum(duraciones)
    objetivo = voz - BAJO_LA_VOZ
    mezcla *= 10 ** ((objetivo - lufs(w)) / 20)
ogg(mezcla, MUSICA / "fondo-v2.ogg", 6)
(MUSICA / "latidos-v2.json").write_text(json.dumps(latidos, separators=(",", ":")) + "\n", "utf-8")


# ---------- Sonidos nuevos ----------
def barrido(seg, f0, f1, pico, ancho=0.55, pan=(-0.6, 0.6)):
    """Ruido que recorre frecuencias, con el volumen máximo en `pico` (0 a 1)."""
    n, v, salto = round(seg * SR), 1024, 256
    ruido, x, h = azar.standard_normal(n + v), np.zeros(n + v), np.hanning(v)
    f = np.fft.rfftfreq(v, 1 / SR)
    for a in range(0, n, salto):
        centro = f0 * (f1 / f0) ** (a / n)
        mascara = np.exp(-(np.log2(np.maximum(f, 1) / centro) / ancho) ** 2)
        x[a:a + v] += np.fft.irfft(np.fft.rfft(ruido[a:a + v] * h) * mascara) * h
    p = np.arange(n) / n
    x = x[:n] * np.where(p < pico, (p / pico) ** 2, ((1 - p) / (1 - pico)) ** 2)
    lado = np.linspace(*pan, n)
    return np.stack([x * np.sqrt((1 - lado) / 2), x * np.sqrt((1 + lado) / 2)], 1)


def brillo(seg, notas):
    x = np.zeros((round(seg * SR), 2))
    for i, nota in enumerate(notas):
        a = round(i * 0.055 * SR)
        o = pulsada(nota, 0.9) * (0.9 ** i)
        o = o[: len(x) - a]
        pan = 0.6 * math.sin(i * 2.1)
        x[a:a + len(o)] += o[:, None] * [math.sqrt((1 - pan) / 2), math.sqrt((1 + pan) / 2)]
    return x * rampa(len(x), 0.002, 0.25)[:, None]


def subida(seg):
    x = barrido(seg, 250, 2600, 0.93, 0.6, (0, 0))
    t = eje(seg)[: len(x)]
    p = t / seg
    tono = np.sin(2 * np.pi * np.cumsum(220 * 2 ** (p * 1.0)) / SR) * p ** 2.5 * rampa(len(t), 0.02, 0.05)
    return x / np.abs(x).max() + 0.35 * tono[:, None]


def apagado():
    t = eje(0.75)
    f = 55 + 240 * np.exp(-t * 5)
    o = (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR)) * np.exp(-t * 4) * rampa(len(t), 0.01, 0.2)
    return np.stack([o, o], 1)


SONIDOS = {
    "barrido-1": barrido(0.8, 300, 2200, 0.5),
    "barrido-2": barrido(0.8, 2000, 350, 0.45, pan=(0.6, -0.6)),
    "barrido-corto": barrido(0.5, 350, 1500, 0.55, pan=(0, 0)),
    "subida": subida(0.9),
    "brillo": brillo(1.1, [72, 76, 79, 84]),
    "brillo-largo": brillo(1.9, [67, 72, 76, 79, 84, 88, 91]),
    "apagado": apagado(),
}
for nombre, x in SONIDOS.items():
    ogg(x * 0.7 / np.abs(x).max(), SFX / f"{nombre}.ogg", 5)

golpes = {q for q, _ in latidos}
assert all(i in golpes for i in inicio), "un cambio de escena quedó fuera de golpe"
huella = hashlib.sha256((mezcla * 32767).astype("<i2").tobytes()).hexdigest()[:16]
print(f"silencios: {CAE}-{CON} y {CALLA}-{SI}; {TOTAL} cuadros, {len(latidos)} golpes, voz {voz:.1f} LUFS, música {objetivo:.1f} LUFS, huella {huella}")

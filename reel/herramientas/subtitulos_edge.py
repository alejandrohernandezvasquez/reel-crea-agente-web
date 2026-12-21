"""Regenera la voz con edge-tts guardando el instante exacto de cada palabra y escribe los captions
con el texto del guion. Se corre desde studio/ con el Python de .venv-voz."""
import asyncio
import json
import re
import subprocess
import sys
import tempfile
import wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import edge_tts
import numpy as np

VOZ, RATE = "es-MX-JorgeNeural", "+12%"
SR = 48000
OUT = Path("public/voz")


async def pedir(texto, mp3):
    marcas = []
    with open(mp3, "wb") as f:
        async for c in edge_tts.Communicate(texto, VOZ, rate=RATE, boundary="WordBoundary").stream():
            if c["type"] == "audio":
                f.write(c["data"])
            elif c["type"] == "WordBoundary":
                marcas.append((c["text"], c["offset"] / 1e4, (c["offset"] + c["duration"]) / 1e4))
    return marcas


def limpia(s):
    return re.sub(r"[^\wáéíóúüñ]", "", s.lower())


def escena(e):
    with tempfile.TemporaryDirectory() as tmp:
        mp3 = f"{tmp}/a.mp3"
        marcas = asyncio.run(pedir(e["tts"], mp3))
        pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", mp3, "-f", "s16le", "-ar", str(SR), "-ac", "1", "-"],
                             capture_output=True, check=True).stdout
        x = np.frombuffer(pcm, np.int16)
        fuerte = np.flatnonzero(np.abs(x.astype(int)) > 10 ** (-45 / 20) * 32768)
        ini = max(0, fuerte[0] - int(0.04 * SR))
        fin = min(len(x), fuerte[-1] + int(0.12 * SR))
        wav = OUT / f"escena-{e['id']}.wav"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-",
                        "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-c:a", "pcm_s16le", str(wav)],
                       input=x[ini:fin].tobytes(), check=True)
    with wave.open(str(wav)) as w:
        dur = w.getnframes() / w.getframerate() * 1000
    quita = ini / SR * 1000
    # Cada palabra del guion consume una o más marcas; crea-agente-web consume tres.
    tts, texto = e["tts"].split(), e["texto"].split()
    grupos, k = [], 0
    for w in texto:
        n = 3 if "crea-agente-web" in w else 1
        grupos.append("".join(limpia(t) for t in tts[k:k + n]))
        k += n
    caps, m = [], 0
    for w, obj in zip(texto, grupos):
        acum, a, b = "", None, None
        while m < len(marcas) and len(acum) < len(obj):
            t, s, f = marcas[m]
            acum += limpia(t)
            a, b, m = s if a is None else a, f, m + 1
        if acum != obj:
            raise ValueError(f"escena {e['id']}: {w!r} esperaba {obj!r} y llegó {acum!r}")
        caps.append({"text": f" {w}", "startMs": round(max(0, a - quita)), "endMs": round(min(dur, b - quita)),
                     "timestampMs": round(max(0, a - quita)), "confidence": None})
    if m != len(marcas) or any(c["endMs"] <= c["startMs"] for c in caps):
        raise ValueError(f"escena {e['id']}: marcas sobrantes o en desorden")
    (OUT / f"captions-escena-{e['id']}.json").write_text(json.dumps(caps, ensure_ascii=False, indent=1), "utf-8")
    return e["id"], round(dur / 1000, 3), caps[-1]["endMs"]


# Sin argumentos rehace todas las escenas; con ids (p. ej. 01 02 07) rehace solo esas.
solo = set(sys.argv[1:])
g = json.loads(Path("storyboards/agente-web/guion.json").read_text("utf-8"))
with ThreadPoolExecutor(3) as p:
    r = list(p.map(escena, [e for e in g if not solo or e["id"] in solo]))
durs = json.loads((OUT / "duraciones.json").read_text("utf-8")) if solo else {}
durs.update({i: d for i, d, _ in r})
(OUT / "duraciones.json").write_text(json.dumps(dict(sorted(durs.items())), indent=1), "utf-8")
for x in r:
    print(*x)
print("total", round(sum(d for _, d, _ in r), 2))

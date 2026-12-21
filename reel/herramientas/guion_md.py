"""Escribe guion.md desde guion.json con la duración real de cada audio. Se corre desde studio/."""
import json
import wave

B = "storyboards/agente-web/"
g = json.load(open(B + "guion.json", encoding="utf-8"))
total = 0.0
L = ["# Guion de voz", "", "La columna hechos remite a `hechos.md`.", "",
     "| Escena | Voz | Palabras | En pantalla | Hechos | Audio |", "|---|---|---|---|---|---|"]
for e in g:
    with wave.open(f"public/voz/escena-{e['id']}.wav") as w:
        d = w.getnframes() / w.getframerate()
    total += d
    L.append(f"| {e['id']} {e['nombre']} | {e['texto']} | {len(e['texto'].split())} | {e['pantalla']} | {e['hechos']} | {d:.1f} s |")
n = sum(len(e["texto"].split()) for e in g)
L += ["", f"Total: {n} palabras, {total:.1f} s de voz y unos {total + 6:.0f} s con aire entre escenas y 2 s de cierre quieto.", ""]
open(B + "guion.md", "w", encoding="utf-8").write("\n".join(L))
print(L[-2])

"""Crea src-<tema>/ a partir de src/ cambiando solo los colores. Se corre desde studio/:
   py -3 herramientas/tema.py brasa

Los colores clave se asignan a mano. Los azules neutros restantes (paneles, textos grises) conservan
su claridad y giran al tono del tema. Al final comprueba que, sin contar colores, ambos códigos son iguales.
"""
import colorsys
import re
import shutil
import sys
from pathlib import Path

# Claves: fondo, acento, azul de burbujas, morado de marca, violeta de líneas, en línea / publicado.
TEMAS = {
    "brasa": {
        "tono": 305, "sat": 1.0,
        "060A14": "0E0513", "4FC3CF": "FFB52E", "2367A3": "D81E66", "5B2E86": "7A1FA2",
        "A78BFA": "FF5C8A", "34D399": "3DF0A8", "D9FBFF": "FFF4D1", "0E2C55": "4A0B5E",
        "1B4350": "7A1E3C", "14345C": "5B1A7A", "133455": "5E1550", "08243A": "2A0A2E",
        "307CC4": "D81E66", "7C5CE0": "8A4BFF", "C2488C": "FF5C8A", "F08A4B": "FF6E32",
    },
}
# Los tres negocios conservan su color, porque son parte de la historia.
FIJOS = {"0F4A63", "2F93B3", "E6F5FA", "FBEFDD", "5A3214", "C9772B", "E9E5FB", "32206B", "7457D6", "E08434"}

HEX = re.compile(r"#([0-9A-Fa-f]{6})\b")
RGBA = re.compile(r"(rgba\()(\d{1,3}),\s?(\d{1,3}),\s?(\d{1,3})(,)")
LISTA = re.compile(r"\[(\d{1,3}), (\d{1,3}), (\d{1,3})\]")
NO_COLOR = {(0, 1, 2), (0, 1, 0), (0, 3, 6), (0, 7, 14), (170, 130, 190)}


def nuevo(h, tema):
    h = h.upper()
    if h in FIJOS:
        return h
    if h in tema:
        return tema[h]
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    hue, luz, sat = colorsys.rgb_to_hls(r, g, b)
    if sat < 0.02 or not 165 <= hue * 360 <= 250:
        return h
    r, g, b = colorsys.hls_to_rgb(tema["tono"] / 360, luz, min(1, sat * tema["sat"]))
    return "".join(f"{round(x * 255):02X}" for x in (r, g, b))


def tiñe(t, tema):
    def num(a, b, c):
        n = nuevo(f"{int(a):02X}{int(b):02X}{int(c):02X}", tema)
        return [str(int(n[i:i + 2], 16)) for i in (0, 2, 4)]

    t = HEX.sub(lambda m: "#" + nuevo(m[1], tema), t)
    t = RGBA.sub(lambda m: m[1] + ",".join(num(m[2], m[3], m[4])) + m[5], t)
    return LISTA.sub(lambda m: m[0] if tuple(map(int, m.groups())) in NO_COLOR else "[" + ", ".join(num(*m.groups())) + "]", t)


def sin_color(t):
    t = RGBA.sub("rgba(C,", HEX.sub("#C", t))
    return LISTA.sub(lambda m: m[0] if tuple(map(int, m.groups())) in NO_COLOR else "[C]", t)


nombre = sys.argv[1]
tema = TEMAS[nombre]
origen, destino = Path("src"), Path(f"src-{nombre}")
shutil.copytree(origen, destino, dirs_exist_ok=True)
Path(f"brand-{nombre}.json").write_text(tiñe(Path("brand.json").read_text("utf-8"), tema), "utf-8")
cambiados = 0
for a in sorted(origen.rglob("*.ts*")):
    antes = a.read_bytes().decode("utf-8")
    d = tiñe(antes, tema)
    if sin_color(antes) != sin_color(d):
        sys.exit(f"{a}: cambió algo además del color")
    cambiados += antes != d
    if a.name == "brand.ts":
        d = d.replace("../../brand.json", f"../../brand-{nombre}.json")
    (destino / a.relative_to(origen)).write_bytes(d.encode("utf-8"))
print(f"{destino}: {cambiados} archivos con color nuevo; textos, tiempos y movimiento idénticos")

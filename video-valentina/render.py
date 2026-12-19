"""Video cronologico vertical (1080x1920) con estilo album de recortes de papel.

Uso: python3 render.py [salida.mp4]
Las fotos van en fotos/ y los textos en escenas.json (ambos privados, fuera de git).
La musica se genera con musica.py, o se usa musica.mp3 / musica.wav si existe en esta carpeta.
"""
import json
import math
import random
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

BASE = Path(__file__).parent
FOTOS = BASE / "fotos"
FUENTES = BASE / "fonts"
W, H, FPS = 1080, 1920, 30
TRANS = 0.8  # segundos del cambio de pagina

# Paleta vintage: papel kraft y papeles envejecidos, recortes en tonos profundos
PAPELES = [(214, 182, 140), (236, 224, 198), (196, 162, 120), (226, 210, 178),
           (188, 190, 162), (210, 182, 166), (178, 188, 194)]
RECORTES = [(170, 82, 58), (190, 146, 60), (104, 114, 68), (46, 64, 92),
            (122, 44, 52), (44, 96, 98), (88, 116, 140)]
CREMA_PAPEL = (241, 232, 212)
TINTA = (62, 50, 44)

ESCENAS = json.loads((BASE / "escenas.json").read_text(encoding="utf-8"))


# ---------- utilidades ----------

def fuente(nombre, tam, estilo=None):
    f = ImageFont.truetype(str(FUENTES / nombre), tam)
    if estilo:
        nombres = f.get_variation_names()
        f.set_variation_by_name(next(n for n in nombres if n.decode().split()[0] == estilo))
    return f


def suave(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


def rebote(t):
    """Ease-out con un pequeno rebote al final (0..1)."""
    t = max(0.0, min(1.0, t))
    c1, c3 = 1.70158, 2.70158
    return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2


def papel(w, h, color, rng, grano=10):
    """Textura de papel: color base con manchas suaves y grano fino."""
    baja = rng.standard_normal((max(2, h // 90), max(2, w // 90)))
    baja = np.array(Image.fromarray(((baja + 3) * 40).clip(0, 255).astype("uint8")).resize((w, h), Image.BICUBIC),
                    dtype=np.float32) / 40 - 3
    fino = rng.standard_normal((h, w)).astype(np.float32)
    img = np.array(color, dtype=np.float32)[None, None, :] + (baja * 4 + fino * grano * 0.35)[:, :, None]
    # fibras
    return Image.fromarray(img.clip(0, 255).astype("uint8"), "RGB")


def borde_rasgado(w, h, rng, amp=6, lados="tblr"):
    """Mascara L de un rectangulo con bordes irregulares, como papel cortado a mano."""
    m = Image.new("L", (w, h), 0)
    pts = []
    paso = 9

    def ruido(n):
        return np.cumsum(rng.uniform(-1, 1, n)) * 0.6 + rng.uniform(-1, 1, n)

    nx, ny = w // paso + 2, h // paso + 2
    top = ruido(nx) * (amp if "t" in lados else 0)
    der = ruido(ny) * (amp if "r" in lados else 0)
    bot = ruido(nx) * (amp if "b" in lados else 0)
    izq = ruido(ny) * (amp if "l" in lados else 0)
    for i in range(nx):
        pts.append((min(w, i * paso), amp + top[i]))
    for i in range(ny):
        pts.append((w - amp + der[i], min(h, i * paso)))
    for i in reversed(range(nx)):
        pts.append((min(w, i * paso), h - amp + bot[i]))
    for i in reversed(range(ny)):
        pts.append((amp + izq[i], min(h, i * paso)))
    ImageDraw.Draw(m).polygon(pts, fill=255)
    return m


def con_sombra(sprite, dx=6, dy=10, blur=9, opac=95):
    """Devuelve el sprite RGBA con su sombra de papel debajo (lienzo ampliado)."""
    pad = blur * 3 + max(abs(dx), abs(dy))
    w, h = sprite.size
    out = Image.new("RGBA", (w + 2 * pad, h + 2 * pad), (0, 0, 0, 0))
    a = sprite.getchannel("A").point(lambda v: v * opac // 255)
    sombra = Image.new("RGBA", out.size, (40, 25, 15, 0))
    s_alpha = Image.new("L", out.size, 0)
    s_alpha.paste(a, (pad + dx, pad + dy))
    sombra.putalpha(s_alpha.filter(ImageFilter.GaussianBlur(blur)))
    out = Image.alpha_composite(out, sombra)
    capa = Image.new("RGBA", out.size, (0, 0, 0, 0))
    capa.paste(sprite, (pad, pad))
    return Image.alpha_composite(out, capa)


def recorte(mask, color, rng):
    """Figura de papel recortado de un color, con grano."""
    tex = papel(mask.width, mask.height, color, rng, grano=8).convert("RGBA")
    tex.putalpha(mask)
    return tex


def pegar(dest, sprite, cx, cy, escala=1.0, alfa=1.0, angulo=0.0):
    if escala <= 0.01 or alfa <= 0.01:
        return
    s = sprite
    if angulo:
        s = s.rotate(angulo, resample=Image.BICUBIC, expand=True)
    if abs(escala - 1) > 0.002:
        s = s.resize((max(1, int(s.width * escala)), max(1, int(s.height * escala))), Image.BILINEAR)
    if alfa < 1:
        s = s.copy()
        s.putalpha(s.getchannel("A").point(lambda v: int(v * alfa)))
    dest.alpha_composite(s, (int(cx - s.width / 2), int(cy - s.height / 2))) if _dentro(dest, s, cx, cy) else \
        _pegar_recortado(dest, s, int(cx - s.width / 2), int(cy - s.height / 2))


def _dentro(dest, s, cx, cy):
    x, y = int(cx - s.width / 2), int(cy - s.height / 2)
    return x >= 0 and y >= 0 and x + s.width <= dest.width and y + s.height <= dest.height


def _pegar_recortado(dest, s, x, y):
    capa = Image.new("RGBA", dest.size, (0, 0, 0, 0))
    capa.paste(s, (x, y))
    dest.alpha_composite(capa)


# ---------- figuras de papel ----------

def mascara_corazon(t):
    m = Image.new("L", (t, t), 0)
    pts = []
    for i in range(120):
        a = 2 * math.pi * i / 120
        x = 16 * math.sin(a) ** 3
        y = 13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)
        pts.append((t / 2 + x * t / 36, t / 2.1 - y * t / 36))
    ImageDraw.Draw(m).polygon(pts, fill=255)
    return m


def mascara_estrella(t):
    m = Image.new("L", (t, t), 0)
    pts = []
    for i in range(10):
        r = t / 2 if i % 2 == 0 else t / 4.6
        a = -math.pi / 2 + i * math.pi / 5
        pts.append((t / 2 + r * math.cos(a), t / 2 + r * math.sin(a)))
    ImageDraw.Draw(m).polygon(pts, fill=255)
    return m


def mascara_hoja(t):
    """Hoja de papel: lente entre dos arcos, con nervadura recortada."""
    m = Image.new("L", (t, t), 0)
    d = ImageDraw.Draw(m)
    pts = [(t / 2 + t * 0.32 * math.sin(math.pi * i / 40) * (1 if j == 0 else -1), t * 0.05 + t * 0.9 * i / 40)
           for j in (0, 1) for i in (range(41) if j == 0 else reversed(range(41)))]
    d.polygon(pts, fill=255)
    d.line([(t / 2, t * 0.12), (t / 2, t * 0.92)], fill=0, width=max(2, t // 30))
    return m.rotate(35, resample=Image.BICUBIC)


def mascara_nube(w, h):
    m = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(m)
    d.ellipse((0, h * .35, w * .45, h), fill=255)
    d.ellipse((w * .2, 0, w * .7, h * .85), fill=255)
    d.ellipse((w * .5, h * .25, w, h), fill=255)
    d.rectangle((w * .2, h * .6, w * .8, h), fill=255)
    return m


def globo(color, rng, t=110):
    """Globo de papel con su nudo; el hilo se dibuja aparte."""
    w, h = t, int(t * 1.22)
    m = Image.new("L", (w, h + 16), 0)
    d = ImageDraw.Draw(m)
    d.ellipse((0, 0, w, h), fill=255)
    d.polygon([(w / 2 - 9, h + 14), (w / 2 + 9, h + 14), (w / 2, h - 6)], fill=255)
    g = recorte(m, color, rng)
    brillo = Image.new("RGBA", g.size, (0, 0, 0, 0))
    ImageDraw.Draw(brillo).ellipse((w * .2, h * .14, w * .38, h * .36), fill=(255, 255, 255, 110))
    return Image.alpha_composite(g, brillo)


def racimo_globos(rng, n=5, t=100):
    """Ramo de globos atados con hilos que convergen en un punto."""
    lienzo = Image.new("RGBA", (int(t * 5.0), int(t * 5.4)), (0, 0, 0, 0))
    base = (lienzo.width // 2, lienzo.height - 10)
    d = ImageDraw.Draw(lienzo)
    pos = []
    for i in range(n):
        a = -math.pi / 2 + (i - (n - 1) / 2) * 0.30
        r = t * (2.6 + 0.35 * (i % 2))
        pos.append((base[0] + r * math.cos(a) * 1.05, base[1] + r * math.sin(a)))
    for x, y in pos:
        d.line([base, (x, y + t * 0.6)], fill=(110, 90, 80, 200), width=2)
    colores = rng.permutation(len(RECORTES))
    for i, (x, y) in enumerate(pos):
        g = con_sombra(globo(RECORTES[colores[i % len(colores)]], rng, int(t * rng.uniform(.9, 1.08))), 4, 7, 6, 80)
        _pegar_recortado(lienzo, g, int(x - g.width / 2), int(y - g.height / 2))
    return lienzo


def cinta(color, rng, w=190, h=54):
    """Cinta washi semitransparente con rayas o puntos y extremos dentados."""
    tira = Image.new("RGBA", (w, h), color + (185,))
    d = ImageDraw.Draw(tira)
    claro = tuple(min(255, c + 45) for c in color) + (200,)
    if rng.random() < .5:
        for x in range(-h, w, 22):
            d.polygon([(x, h), (x + 10, h), (x + 10 + h, 0), (x + h, 0)], fill=claro)
    else:
        for x in range(10, w, 26):
            for y in (13, 40):
                d.ellipse((x - 5 + (y > 20) * 13, y - 5, x + 5 + (y > 20) * 13, y + 5), fill=claro)
    m = Image.new("L", (w, h), 0)
    pts = [(0, 0)]
    for y in range(0, h + 1, 6):
        pts.append((rng.uniform(0, 7), y))
    pts += [(w, h)]
    for y in range(h, -1, -6):
        pts.append((w - rng.uniform(0, 7), y))
    ImageDraw.Draw(m).polygon(pts, fill=255)
    tira.putalpha(Image.fromarray(np.minimum(np.array(m), np.array(tira.getchannel("A")))))
    return tira


def ficha_letra(ch, tam, color, rng, f, invertida=False):
    """Letra recortada de revista: papel de color con letra crema, o papel crema con letra de color."""
    m = borde_rasgado(tam, int(tam * 1.12), rng, amp=4)
    fondo, tinta = (CREMA_PAPEL, color) if invertida else (color, (246, 238, 220))
    p = recorte(m, fondo, rng)
    d = ImageDraw.Draw(p)
    d.text((tam / 2, tam * 0.58), ch.upper(), font=f, fill=tinta, anchor="mm")
    return con_sombra(p, 3, 6, 5, 90)


def fichas_palabras(texto, rng, max_ancho=W - 110, tam_max=128):
    """Lineas de fichas de letras, ajustando el tamano a la palabra mas larga."""
    palabras = texto.split()
    larga = max(len(p) for p in palabras)
    tam = int(min(tam_max, max_ancho / (larga * 1.05)))
    tipos = [fuente("Cormorant.ttf", int(tam * 0.92), "Bold"), fuente("Montserrat.ttf", int(tam * 0.66), "Bold"),
             fuente("Cormorant-Italic.ttf", int(tam * 0.9), "Bold")]
    lineas = []
    k = rng.integers(0, len(RECORTES))
    for p in palabras:
        fila = []
        for ch in p:
            f = tipos[rng.integers(0, len(tipos))]
            fila.append((ficha_letra(ch, tam, RECORTES[k % len(RECORTES)], rng, f, invertida=rng.random() < 0.35),
                         rng.uniform(-6, 6), rng.uniform(-6, 6)))
            k += 1
        lineas.append(fila)
    return lineas, tam


def dibujar_fichas(dest, lineas, tam, cy, t, t0=0.0, retardo=0.07):
    alto = tam * 1.2
    y0 = cy - alto * (len(lineas) - 1) / 2
    n = 0
    for li, fila in enumerate(lineas):
        ancho = len(fila) * tam * 1.05
        x = W / 2 - ancho / 2 + tam * 0.525
        for spr, ang, dy in fila:
            p = (t - t0 - n * retardo) / 0.45
            if p > 0:
                pegar(dest, spr, x, y0 + li * alto + dy, escala=rebote(p), angulo=ang)
            x += tam * 1.05
            n += 1


# ---------- paginas ----------

def fondo_pagina(rng, idx):
    color = PAPELES[idx % len(PAPELES)]
    pag = papel(W, H, color, rng).convert("RGBA")
    # cuadricula suave de cuaderno en algunas paginas
    if idx % 3 == 1:
        d = ImageDraw.Draw(pag)
        for y in range(0, H, 54):
            d.line([(0, y), (W, y)], fill=tuple(max(0, c - 22) for c in color) + (255,), width=1)
    # banda de papel rasgado abajo y arriba
    for (y, h, lados) in ((H - 300, 330, "t"), (-30, 250, "b")):
        c2 = PAPELES[(idx + 3 + (y < 0)) % len(PAPELES)]
        c2 = tuple(max(0, v - 18) for v in c2)
        banda = recorte(borde_rasgado(W + 60, h, rng, amp=14, lados=lados), c2, rng)
        bs = con_sombra(banda, 0, 5 if y > 0 else -5, 8, 70)
        _pegar_recortado(pag, bs, -30 - (bs.width - banda.width) // 2, y - (bs.height - banda.height) // 2)
    return pag


def decoraciones(rng, idx, n=7):
    """Corazones, estrellas y nubes de papel dispersos en los margenes."""
    items = []
    zonas = [(70, 330), (W - 70, 300), (80, H - 420), (W - 90, H - 380), (W - 80, 760), (70, 1150), (W - 60, 1320)]
    rng.shuffle(zonas)
    for z in zonas[:n]:
        tipo = rng.choice(["estrella", "hoja", "hoja", "estrella", "punto"])
        col = RECORTES[rng.integers(0, len(RECORTES))]
        if tipo == "hoja":
            m = mascara_hoja(int(rng.uniform(70, 110)))
        elif tipo == "punto":
            m = Image.new("L", (46, 46), 0)
            ImageDraw.Draw(m).ellipse((0, 0, 45, 45), fill=255)
        else:
            m = mascara_estrella(int(rng.uniform(55, 85)))
        spr = con_sombra(recorte(m, col, rng), 3, 6, 5, 80)
        items.append((spr, z[0] + rng.uniform(-20, 20), z[1] + rng.uniform(-30, 30), rng.uniform(-20, 20),
                      rng.uniform(0, 6.28)))
    return items


def polaroid(foto, texto, rng, angulo):
    max_w, max_h = 840, 900
    e = min(max_w / foto.width, max_h / foto.height)
    fw, fh = int(foto.width * e), int(foto.height * e)
    foto = foto.resize((fw, fh), Image.LANCZOS)
    bl, bb = 30, 150
    pw, ph = fw + 2 * bl, fh + bl + bb
    p = papel(pw, ph, (246, 240, 226), rng, grano=6).convert("RGBA")
    p.paste(foto, (bl, bl))
    d = ImageDraw.Draw(p)
    # texto escrito a mano en el margen inferior, ajustado al ancho
    tam = 78
    while True:
        f = fuente("Caveat.ttf", tam, "Bold")
        if d.textlength(texto, font=f) <= pw - 70 or tam <= 44:
            break
        tam -= 3
    d.text((pw / 2, fh + bl + bb / 2 + 4), texto, font=f, fill=TINTA, anchor="mm")
    # cintas en dos esquinas
    lienzo = Image.new("RGBA", (pw + 160, ph + 160), (0, 0, 0, 0))
    lienzo.alpha_composite(con_sombra(p, 8, 14, 12, 105), (80 - 48, 80 - 48))
    for (cx, cy, a) in ((80 + 40, 80 + 10, 38), (80 + pw - 40, 80 + 10, -38)):
        c = cinta(RECORTES[rng.integers(0, len(RECORTES))], rng)
        c = c.rotate(a + rng.uniform(-6, 6), resample=Image.BICUBIC, expand=True)
        _pegar_recortado(lienzo, c, int(cx - c.width / 2), int(cy - c.height / 2))
    return lienzo.rotate(angulo, resample=Image.BICUBIC, expand=True)


class Escena:
    def __init__(self, esc, idx):
        self.esc, self.dur, self.idx = esc, esc["dur"], idx
        rng = np.random.default_rng(1000 + idx)
        self.rng = rng
        self.fondo = fondo_pagina(rng, idx)
        self.decos = decoraciones(rng, idx, 5 if esc["tipo"] == "foto" else 6)
        if esc["tipo"] == "foto":
            self.ang = (2.5 + rng.uniform(0, 2)) * (1 if idx % 2 else -1)
            # "imgs": varias fotos seguidas en el mismo marco (rafaga), cada una ~0.9 s
            self.pols = []
            for nombre in esc.get("imgs", [esc.get("img")]):
                img = ImageOps.exif_transpose(Image.open(FOTOS / nombre)).convert("RGB")
                self.pols.append(polaroid(img, esc["texto"], np.random.default_rng(5000 + idx), self.ang))
            self.anio, self.tam_anio = fichas_palabras(esc["anio"], rng, tam_max=120)
            self.globos = racimo_globos(rng, 3, 62) if idx % 4 == 0 else None
        else:
            textos = {"titulo": esc.get("grande", ""), "capitulo": esc.get("nombre", "")}
            self.letras, self.tam = fichas_palabras(textos[esc["tipo"]], rng)
            self.globos = racimo_globos(rng, 6, 105)

    def frame(self, t):
        pag = self.fondo.copy()
        for spr, x, y, ang, fase in self.decos:
            pegar(pag, spr, x, y + 6 * math.sin(t * 1.3 + fase), angulo=ang + 3 * math.sin(t * 0.8 + fase))
        e = self.esc
        if e["tipo"] == "foto":
            if self.globos is not None:
                pegar(pag, self.globos, W - 150, 360 + 10 * math.sin(t * 1.1), escala=0.85)
            dibujar_fichas(pag, self.anio, self.tam_anio, 300, t, 0.15)
            p = (t - 0.25) / 0.75
            if p > 0:
                k = min(len(self.pols) - 1, max(0, int((t - 1.0) / 0.9)))
                pegar(pag, self.pols[k], W / 2, 1010 - 90 * (1 - rebote(p)), escala=1.12 - 0.12 * rebote(p),
                      alfa=suave(p * 2.5))
        elif e["tipo"] == "titulo":
            pegar(pag, self.globos, W / 2, 470 - 25 * t + 12 * math.sin(t * 1.2), escala=1.0,
                  alfa=suave(t / 0.8))
            dibujar_fichas(pag, self.letras, self.tam, 1050, t, 0.3, 0.09)
            if e.get("chico"):
                self._texto_mano(pag, e["chico"], 1300, t, 1.3)
        else:
            pegar(pag, self.globos, W / 2, 500 + 10 * math.sin(t * 1.2), escala=0.8, alfa=suave(t / 0.8))
            self._texto_mano(pag, e["num"], 880, t, 0.1, tam=96)
            dibujar_fichas(pag, self.letras, self.tam, 1150, t, 0.45, 0.07)
        # leve acercamiento de toda la pagina
        z = 1 + 0.025 * (t / self.dur)
        if z > 1.001:
            cw, ch = W / z, H / z
            pag = pag.resize((W, H), Image.BILINEAR, box=((W - cw) / 2, (H - ch) / 2, (W + cw) / 2, (H + ch) / 2))
        return pelicula(pag.convert("RGB"))

    def _texto_mano(self, pag, texto, y, t, t0, tam=84):
        a = suave((t - t0) / 0.8)
        if a <= 0:
            return
        f = fuente("Caveat.ttf", tam, "Bold")
        capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(capa)
        lineas = []
        for parrafo in texto.split("\n"):  # "\n" en escenas.json fuerza un salto de linea
            linea = ""
            for p in parrafo.split():
                prueba = (linea + " " + p).strip()
                if d.textlength(prueba, font=f) > W - 160 and linea:
                    lineas.append(linea)
                    linea = p
                else:
                    linea = prueba
            lineas.append(linea)
        for i, l in enumerate(lineas):
            d.text((W / 2, y + i * tam * 1.1 + 15 * (1 - a)), l, font=f, fill=TINTA + (int(255 * a),), anchor="mm")
        pag.alpha_composite(capa)


_VINETA = None


def pelicula(img):
    """Tono calido y vineta suave, como una foto antigua."""
    global _VINETA
    if _VINETA is None:
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        r = np.sqrt(((xx - W / 2) / (W * 0.62)) ** 2 + ((yy - H / 2) / (H * 0.62)) ** 2)
        _VINETA = Image.fromarray((np.clip((r - 0.55) / 0.6, 0, 1) ** 1.6 * 150).astype("uint8"))
    return Image.composite(Image.new("RGB", (W, H), (48, 30, 18)), img, _VINETA)


def preparar_musica(total):
    for nombre in ("musica.mp3", "musica.m4a", "musica.wav"):
        if (BASE / nombre).exists():
            return BASE / nombre, True
    wav = BASE / "musica-vals.wav"
    subprocess.run([sys.executable, str(BASE / "musica.py"), f"{total:.2f}", str(wav)], check=True)
    return wav, False


def main():
    salida = sys.argv[1] if len(sys.argv) > 1 else str(BASE / "valentina-album.mp4")
    escenas = [Escena(e, i) for i, e in enumerate(ESCENAS)]
    inicios, t = [], 0.0
    for e in escenas:
        inicios.append(t)
        t += e.dur - TRANS
    total = t + TRANS
    nframes = int(total * FPS)
    musica, propia = preparar_musica(total)

    entrada_audio = ["-i", str(musica)]
    filtro = ["-af", f"afade=t=out:st={total - 4:.2f}:d=4"] if propia else []
    ff = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
         "-r", str(FPS), "-i", "-", *entrada_audio, "-map", "0:v", "-map", "1:a", *filtro,
         "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p",
         "-c:a", "aac", "-b:a", "192k", "-t", f"{total:.2f}", "-movflags", "+faststart", salida],
        stdin=subprocess.PIPE,
    )
    negro = Image.new("RGB", (W, H), (0, 0, 0))
    for n in range(nframes):
        t = n / FPS
        activas = [(i, e) for i, e in enumerate(escenas) if inicios[i] <= t < inicios[i] + e.dur]
        img = None
        for i, e in activas:
            fr = e.frame(t - inicios[i])
            if img is None:
                img = fr
            else:
                # pagina nueva entra deslizandose desde la derecha, con sombra sobre la anterior
                p = suave((t - inicios[i]) / TRANS)
                x = int(W * (1 - p))
                sombra = Image.new("L", (W, H), 0)
                g = np.clip(1 - (np.arange(W) - (x - 60)) / 60.0, 0, 1)
                g = np.where(np.arange(W) < x - 60, 0, (1 - g) * 120 * (1 - p))
                sombra = Image.fromarray(np.tile(g.astype("uint8"), (H, 1)))
                img = Image.composite(Image.new("RGB", (W, H), (30, 20, 10)), img, sombra)
                img.paste(fr.crop((0, 0, W - x, H)), (x, 0))
        if img is None:
            img = negro
        f = min(1.0, t / 0.6, (total - t) / 1.2)
        if f < 1:
            img = Image.blend(negro, img, max(0.0, f))
        ff.stdin.write(img.tobytes())
    ff.stdin.close()
    ff.wait()
    print(f"Listo: {salida} ({total:.1f} s)")


if __name__ == "__main__":
    main()

"""Video cronologico de Valentina. Genera un MP4 1920x1080 a 30 fps.

Uso: python3 render.py [salida.mp4]
Las fotos van en fotos/ y los textos en escenas.json (ambos privados, fuera de git).
"""
import json
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

BASE = Path(__file__).parent
FOTOS = BASE / "fotos"
FUENTES = BASE / "fonts"
W, H, FPS = 1920, 1080, 30
CROSS = 1.0  # segundos de fundido entre escenas
CREMA = (246, 238, 226)
DORADO = (214, 183, 132)

ESCENAS = json.loads((BASE / "escenas.json").read_text(encoding="utf-8"))


def fuente(nombre, tam, estilo=None):
    f = ImageFont.truetype(str(FUENTES / nombre), tam)
    if estilo:
        nombres = f.get_variation_names()
        elegido = next(n for n in nombres if n.decode().split()[0] == estilo)
        f.set_variation_by_name(elegido)
    return f


def texto_centrado(d, y, txt, f, color, espaciado=0):
    if espaciado:
        anchos = [d.textlength(c, font=f) for c in txt]
        total = sum(anchos) + espaciado * (len(txt) - 1)
        x = (W - total) / 2
        for c, a in zip(txt, anchos):
            d.text((x, y), c, font=f, fill=color, anchor="ls")
            x += a + espaciado
    else:
        d.text((W / 2, y), txt, font=f, fill=color, anchor="ms")


def fondo_oscuro():
    """Fondo calido con vineta suave."""
    img = Image.new("RGB", (W, H), (28, 22, 18))
    luz = Image.new("L", (W, H), 0)
    ImageDraw.Draw(luz).ellipse((W * 0.15, H * 0.05, W * 0.85, H * 0.95), fill=255)
    luz = luz.filter(ImageFilter.GaussianBlur(220))
    calido = Image.new("RGB", (W, H), (70, 52, 40))
    return Image.composite(calido, img, luz)


FONDO = None


def capa_titulo(esc):
    capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(capa)
    if esc["tipo"] == "titulo":
        texto_centrado(d, H / 2 + 40, esc["grande"], fuente("Cormorant-Italic.ttf", 190, "Medium"), CREMA)
        if esc["chico"]:
            d.line((W / 2 - 60, H / 2 + 95, W / 2 + 60, H / 2 + 95), fill=DORADO, width=2)
            texto_centrado(d, H / 2 + 160, esc["chico"].upper(), fuente("Montserrat.ttf", 30, "Light"), DORADO, 6)
    else:
        texto_centrado(d, H / 2 - 50, esc["num"].upper(), fuente("Montserrat.ttf", 30, "Light"), DORADO, 10)
        texto_centrado(d, H / 2 + 70, esc["nombre"], fuente("Cormorant-Italic.ttf", 120, "Medium"), CREMA)
    return capa


def preparar_foto(esc):
    """Devuelve (fondo con la foto enmarcada en 1.12x, capa de texto)."""
    S = 1.12
    BW, BH = int(W * S), int(H * S)
    foto = ImageOps.exif_transpose(Image.open(FOTOS / esc["img"])).convert("RGB")

    # Fondo: la misma foto desenfocada y oscurecida.
    fondo = ImageOps.fit(foto, (BW // 8, BH // 8)).filter(ImageFilter.GaussianBlur(6))
    fondo = fondo.resize((BW, BH), Image.BICUBIC)
    fondo = Image.blend(fondo, Image.new("RGB", (BW, BH), (20, 15, 12)), 0.55)

    # Foto con borde tipo impresion y sombra.
    max_w, max_h = int(1500 * S), int(800 * S)
    esc_f = min(max_w / foto.width, max_h / foto.height)
    fw, fh = int(foto.width * esc_f), int(foto.height * esc_f)
    foto = foto.resize((fw, fh), Image.LANCZOS)
    borde = int(18 * S)
    marco = Image.new("RGB", (fw + 2 * borde, fh + 2 * borde), (250, 246, 238))
    marco.paste(foto, (borde, borde))
    mx = (BW - marco.width) // 2
    my = int(55 * S) + (int(800 * S) + 2 * borde - marco.height) // 2
    sombra = Image.new("L", (BW, BH), 0)
    ImageDraw.Draw(sombra).rectangle((mx + 10, my + 22, mx + marco.width + 10, my + marco.height + 22), fill=170)
    sombra = sombra.filter(ImageFilter.GaussianBlur(28))
    fondo.paste((0, 0, 0), (0, 0), sombra)
    fondo.paste(marco, (mx, my))

    # Texto fijo (no hace zoom).
    capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    grad = Image.new("L", (1, 256))
    for i in range(256):
        grad.putpixel((0, i), int(200 * (i / 255) ** 1.6))
    capa.paste((10, 7, 5), (0, H - 256), grad.resize((W, 256)))
    d = ImageDraw.Draw(capa)
    fa = fuente("Cormorant.ttf", 64, "SemiBold")
    ft = fuente("Cormorant-Italic.ttf", 50, "Medium")
    anio, txt = esc["anio"], esc["texto"]
    sep = "  —  "
    wa, ws, wt = d.textlength(anio, font=fa), d.textlength(sep, font=ft), d.textlength(txt, font=ft)
    x = (W - (wa + ws + wt)) / 2
    y = H - 52
    d.text((x, y), anio, font=fa, fill=DORADO, anchor="ls")
    d.text((x + wa, y), sep, font=ft, fill=DORADO, anchor="ls")
    d.text((x + wa + ws, y), txt, font=ft, fill=CREMA, anchor="ls")
    return fondo, capa


def suave(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


class Escena:
    def __init__(self, esc, idx):
        self.esc, self.dur = esc, esc["dur"]
        if esc["tipo"] == "foto":
            self.base, self.capa = preparar_foto(esc)
            # Alternar zoom de entrada / salida y deriva lateral.
            self.zoom_in = idx % 2 == 0
            self.deriva = 1 if idx % 4 < 2 else -1
        else:
            self.base, self.capa = None, capa_titulo(esc)

    def frame(self, t):
        p = t / self.dur
        if self.base is None:
            img = FONDO.copy()
            alfa = suave(t / 1.2) * suave((self.dur - t) / 1.0)
            # leve ascenso del texto
            dy = int(14 * (1 - suave(t / 1.6)))
            capa = self.capa.transform(self.capa.size, Image.AFFINE, (1, 0, 0, 0, 1, -dy))
        else:
            BW, BH = self.base.size
            z = 1.03 + 0.09 * (p if self.zoom_in else 1 - p)
            cw, ch = BW / z, BH / z
            cx = BW / 2 + self.deriva * (p - 0.5) * 40
            cx = max(cw / 2, min(BW - cw / 2, cx))
            cy = BH / 2
            box = (cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2)
            img = self.base.resize((W, H), Image.BICUBIC, box=box)
            alfa = suave((t - 0.5) / 0.9)
            capa = self.capa
        if alfa > 0:
            c = capa.copy()
            c.putalpha(c.getchannel("A").point(lambda a: int(a * alfa)))
            img.paste(c, (0, 0), c)
        return img


def main():
    global FONDO
    salida = sys.argv[1] if len(sys.argv) > 1 else str(BASE / "valentina-cap1-borrador.mp4")
    FONDO = fondo_oscuro()
    escenas = [Escena(e, i) for i, e in enumerate(ESCENAS)]
    inicios, t = [], 0.0
    for e in escenas:
        inicios.append(t)
        t += e.dur - CROSS
    total = t + CROSS
    nframes = int(total * FPS)

    ff = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
         "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
         "-pix_fmt", "yuv420p", "-movflags", "+faststart", salida],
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
                img = Image.blend(img, fr, suave((t - inicios[i]) / CROSS))
        if img is None:
            img = negro
        # fundido a negro al inicio y final
        f = min(1.0, t / 1.0, (total - t) / 1.5)
        if f < 1:
            img = Image.blend(negro, img, max(0.0, f))
        ff.stdin.write(img.tobytes())
    ff.stdin.close()
    ff.wait()
    print(f"Listo: {salida} ({total:.1f} s)")


if __name__ == "__main__":
    main()

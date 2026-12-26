"""Buat aset tombol popup pelajaran (Ulang/Lanjut/Contoh/Tantang teman) pakai psdwrite.py.

Jalankan:  python make_buttons_psd.py
Hasil per tombol di assets/:
  PNG 360x120 (dipakai game di kartu hasil .ehasil)
  PSD berlayer (bayangan, badan, kilau, teks) yang bisa diedit di Photoshop.
Semua tombol canvas sama besar, teks Baloo 2 terpusat — rapi & sejajar.
Font Baloo2 diunduh sekali ke folder temp bila belum ada.
"""
import os
import urllib.request

from PIL import Image, ImageDraw, ImageFont

from psdwrite import write_psd

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "assets")
W, H = 360, 120
FONT_URL = "https://github.com/google/fonts/raw/main/ofl/baloo2/Baloo2%5Bwght%5D.ttf"
FONT_PATH = os.path.join(os.environ.get("TEMP", HERE), "opencode-baloo2.ttf")

INK = (46, 26, 44, 255)


def get_font(size):
    if not os.path.exists(FONT_PATH):
        os.makedirs(os.path.dirname(FONT_PATH), exist_ok=True)
        urllib.request.urlretrieve(FONT_URL, FONT_PATH)
    return ImageFont.truetype(FONT_PATH, size)


def layer():
    return Image.new("RGBA", (W, H), (0, 0, 0, 0))


def rr(d, box, fill, outline=None, width=8):
    d.rounded_rectangle(box, radius=58, fill=fill, outline=outline, width=width)


def fit_font(text, max_w):
    for size in range(54, 28, -2):
        f = get_font(size)
        if ImageDraw.Draw(layer()).textlength(text, font=f) + 4 <= max_w:
            return f
    return get_font(28)


def make(label, body, border, shadow, text_color):
    # bayangan chunky (hard offset, gaya tombol game)
    sh = layer(); d = ImageDraw.Draw(sh)
    rr(d, [8, 20, W - 8, H - 14], shadow)
    # badan + outline
    bd = layer(); d = ImageDraw.Draw(bd)
    rr(d, [8, 10, W - 8, H - 24], body, border, 8)
    # kilau glossy atas
    gl = layer(); d = ImageDraw.Draw(gl)
    d.rounded_rectangle([30, 18, W - 30, 58], radius=26, fill=(255, 255, 255, 110))
    # teks terpusat (ukuran menyesuaikan teks terpanjang)
    tx = layer(); d = ImageDraw.Draw(tx)
    f = fit_font(label, W - 84)
    d.text((W / 2, (H - 14) / 2 + 4), label, font=f, fill=text_color,
           stroke_width=2, stroke_fill=text_color, anchor="mm")
    return [sh, bd, gl, tx]


def compose(layers):
    out = layer()
    for im in layers:
        out.alpha_composite(im)
    return out


def item(name, im, visible=True):
    return {"type": "layer", "name": name, "visible": visible, "image": im, "left": 0, "top": 0}


CREAM = ((255, 243, 214, 255), (110, 69, 32, 255), (110, 69, 32, 255), (110, 69, 32, 255))
GREEN = ((82, 181, 46, 255), (46, 125, 24, 255), (46, 125, 24, 255), (255, 255, 255, 255))
BUTTONS = [
    ("btn-ulang", "Ulang", CREAM),
    ("btn-lanjut", "Lanjut!", GREEN),
    ("btn-contoh", "Contoh", CREAM),
    ("btn-tantang", "Tantang teman", CREAM),
]

def main():
    os.makedirs(OUT, exist_ok=True)
    for name, label, (body, border, shadow, ink) in BUTTONS:
        layers = make(label, body, border, shadow, ink)
        comp = compose(layers)
        png = os.path.join(OUT, name + ".png")
        comp.save(png)
        items = [
            item("bayangan", layers[0]),
            item("badan", layers[1]),
            item("kilau", layers[2]),
            item("teks", layers[3]),
        ]
        write_psd(os.path.join(OUT, name + ".psd"), (W, H), items, comp)
        print("OK ->", png)


if __name__ == "__main__":
    main()

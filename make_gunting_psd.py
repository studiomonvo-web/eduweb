"""Buat ulang prop gunting (scissors) pakai psdwrite.py — sprite PNG + PSD berlayer.

Gaya sama seperti make_objects_png.py / make_ubi_psd.py (PIL + numpy, layer per
elemen), tapi outputnya juga PSD. Jalankan:  python make_gunting_psd.py

Hasil: assets/obj_gunting.png (transparan, pivot = titik putar di tengah-bawah)
       assets/obj_gunting.psd  (PSD layered via psdwrite.py)
"""
import os

from PIL import Image, ImageDraw, ImageFont

import psdwrite

HERE = os.path.dirname(os.path.abspath(__file__))
INK = (58, 59, 54, 255)
RED = (239, 71, 111, 255)
DARKRED = (201, 48, 79, 255)
YELLOW = (255, 210, 63, 255)
PALE = (255, 255, 255, 255)


def buat_gunting():
    W, H = 400, 320
    items = []

    def layer(img, name, vis=True):
        items.append({"type": "layer", "image": img, "left": 0, "top": 0, "name": name, "visible": vis})

    def blank():
        return Image.new("RGBA", (W, H), (0, 0, 0, 0))

    # kitean utama (blades) — segitiga merah dengan outline putih (gaya kertas potong)
    blades = blank()
    bd = ImageDraw.Draw(blades)
    bd.polygon([(180, 140), (200, 300), (220, 140)], fill=DARKRED)
    bd.line([(180, 140), (200, 300), (220, 140), (180, 140)], fill=PALE, width=8, joint="curve")
    layer(blades, "blades")

    # pegangan (handles) — dua loop putih untuk jari
    handles = blank()
    hd = ImageDraw.Draw(handles)
    hd.ellipse([60, 140, 150, 230], outline=PALE, width=14)
    hd.ellipse([250, 140, 340, 230], outline=PALE, width=14)
    layer(handles, "handles")

    # titik putar (pivot) — kuning bulat dengan outline
    pivot = blank()
    pd = ImageDraw.Draw(pivot)
    pd.ellipse([170, 150, 230, 210], fill=YELLOW, outline=INK, width=8)
    pd.ellipse([184, 164, 216, 196], fill=PALE)
    layer(pivot, "pivot")

    # nama kecil di bawah (opsional, untuk asset)
    try:
        f = ImageFont.truetype("arial.ttf", 18)
        name = blank()
        nd = ImageDraw.Draw(name)
        nd.text((150, 280), "gunting", font=f, fill=INK)
        layer(name, "label")
    except Exception:
        pass

    out = blank()
    for it in items:
        out.alpha_composite(it["image"])

    png = os.path.join(HERE, "assets", "obj_gunting.png")
    out.save(png)
    print("OK ->", png, out.size)

    psd = os.path.join(HERE, "assets", "obj_gunting.psd")
    psdwrite.write_psd(psd, (W, H), items, out)
    print("OK ->", psd)


if __name__ == "__main__":
    buat_gunting()

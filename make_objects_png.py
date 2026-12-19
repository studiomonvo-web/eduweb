"""Buat ulang object yg kurang jelas (jungkat-jungkit dll) jadi PNG langsung.

Gaya sama seperti psdwrite.py (PIL + numpy, layer per elemen), tapi output PNG
bukan PSD. Jalankan:  python make_objects_png.py
Hasil: assets/obj_jungkat.png (transparan, pivot = dasar segitiga tengah-bawah).
"""
import math
import os

from PIL import Image, ImageDraw

INK = (58, 43, 53, 255)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets", "obj_jungkat.png")


def rr(d, box, r, fill=None, outline=None, w=1):
    d.rounded_rectangle(box, radius=r, fill=fill, outline=outline, width=w)


def buat_jungkat():
    W, H = 900, 520
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)

    # segitiga penopang (fulcrum) — dasar di y=430 (pivot)
    tri = [(450, 150), (368, 430), (532, 430)]
    d.polygon(tri, fill=(217, 83, 111, 255), outline=INK, width=8)
    # garis dalam segitiga
    d.line([(450, 200), (450, 410)], fill=(176, 45, 74, 255), width=6)
    # baut pivot
    d.ellipse([428, 128, 472, 172], fill=(255, 210, 63, 255), outline=INK, width=6)

    # papan kayu
    plank = [(52, 92), (848, 92), (848, 150), (52, 150)]
    d.polygon(plank, fill=(185, 131, 90, 255), outline=INK, width=8)
    # serat kayu
    for i, y in enumerate((108, 122, 136)):
        off = 18 if i % 2 else -10
        d.line([(74 + off, y), (826 - off, y)], fill=(154, 102, 58, 255), width=4)
    # simpul kayu
    for cx in (250, 660):
        d.ellipse([cx - 13, 112, cx + 13, 134], outline=(154, 102, 58, 255), width=4)

    # dudukan di kedua ujung
    for cx in (150, 750):
        rr(d, [cx - 78, 58, cx + 78, 98], 16, fill=(240, 188, 122, 255), outline=INK, w=7)
        rr(d, [cx - 78, 58, cx + 78, 78], 10, fill=(255, 226, 176, 255))

    # pegangan (handle) di kedua ujung
    for cx in (96, 804):
        rr(d, [cx - 11, 118, cx + 11, 196], 10, fill=(138, 106, 74, 255), outline=INK, w=6)
        d.ellipse([cx - 17, 186, cx + 17, 214], fill=(255, 210, 63, 255), outline=INK, width=6)

    # highlight glossy di atas papan
    rr(d, [86, 100, 470, 116], 8, fill=(255, 255, 255, 90))

    im.save(OUT)
    print("OK ->", OUT, im.size)


def buat_kaleng(nama, terang, dasar, gelap):
    """Kaleng telepon: badan gradien vertikal, pelek atas, pita label emas."""
    W, H = 256, 300
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    x0, x1, y0, y1 = 48, 208, 52, 252
    # badan gradien (per baris)
    for y in range(y0, y1):
        t = (y - y0) / max(1, (y1 - y0))
        c = tuple(int(terang[i] + (dasar[i] - terang[i]) * t) for i in range(3)) + (255,)
        d.line([(x0, y), (x1, y)], fill=c)
    # pita label emas
    ly0, ly1 = 138, 186
    for y in range(ly0, ly1):
        t = (y - ly0) / max(1, (ly1 - ly0))
        c = tuple(int(255 + (255 - 255) * t) for _ in range(3))
        d.line([(x0, y), (x1, y)], fill=(255, 210, 63, 255))
    # highlight glossy kiri
    d.rounded_rectangle([x0 + 14, y0 + 16, x0 + 44, y1 - 24], radius=14, fill=(255, 255, 255, 70))
    # outline badan
    rr(d, [x0, y0, x1, y1], 26, outline=INK, w=9)
    d.line([(x0 + 4, y0 + 26), (x0 + 4, y1 - 26)], fill=INK, width=6)
    d.line([(x1 - 4, y0 + 26), (x1 - 4, y1 - 26)], fill=INK, width=6)
    d.arc([x0, y1 - 52, x1, y1 + 26], start=0, end=180, fill=INK, width=7)
    # pelek atas (permukaan kaleng terbuka)
    d.ellipse([x0 - 4, y0 - 26, x1 + 4, y0 + 26], fill=(215, 227, 237, 255), outline=INK, width=8)
    d.ellipse([x0 + 22, y0 - 15, x1 - 22, y0 + 15], fill=(168, 186, 200, 255), outline=(110, 130, 148, 255), width=4)
    # bayangan bawah
    d.arc([x0 + 8, y1 - 30, x1 - 8, y1 + 8], start=0, end=180, fill=gelap + (255,), width=6)
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets", nama)
    im.save(out)
    print("OK ->", out, im.size)


if __name__ == "__main__":
    buat_jungkat()
    buat_kaleng("obj_can_red.png", (255, 143, 171), (239, 71, 111), (194, 24, 71))
    buat_kaleng("obj_can_blue.png", (165, 236, 247), (77, 208, 225), (31, 143, 180))

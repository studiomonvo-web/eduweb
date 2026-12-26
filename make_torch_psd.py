"""Buat gambar torch (obor kecil) realistis pakai psdwrite.py — layer per elemen.

Jalankan: python make_torch_psd.py
Hasil: public/assets/kuliner/torch.png (+ torch.psd di assets/psd)
Layer PSD: bayangan, handle, nosel, api, glow (editable di Photoshop).
"""
import os, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from psdwrite import write_psd

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "public", "assets", "kuliner")
PSD = os.path.join(HERE, "assets", "psd")
os.makedirs(OUT, exist_ok=True)
os.makedirs(PSD, exist_ok=True)

W, H = 96, 128
INK = (34, 28, 30, 255)


def layer():
    return Image.new("RGBA", (W, H), (0, 0, 0, 0))


def handle():
    im = layer()
    d = ImageDraw.Draw(im)
    # torch body (metal cylinder) vertical
    cx = W // 2
    top = 52
    bot = H - 8
    d.rounded_rectangle([cx - 16, top, cx + 16, bot], radius=6, fill=(90, 94, 100, 255), outline=(40, 42, 48, 255), width=2)
    # highlight
    d.rounded_rectangle([cx - 13, top + 3, cx - 7, bot - 3], radius=3, fill=(140, 146, 156, 120))
    # grip lines
    for y in range(top + 12, bot - 6, 9):
        d.line([(cx - 14, y), (cx + 14, y)], fill=(50, 52, 58, 180), width=2)
    # button
    d.ellipse([cx - 6, top + 16, cx + 6, top + 28], fill=(180, 60, 50, 255), outline=(90, 30, 24, 255), width=2)
    # nozzle
    d.rectangle([cx - 6, 34, cx + 6, top + 2], fill=(60, 62, 68, 255), outline=(30, 32, 38, 255), width=2)
    d.ellipse([cx - 7, 30, cx + 7, 38], fill=(70, 72, 78, 255), outline=(30, 32, 38, 255), width=2)
    return im


def flame(scale=1.0, intense=1.0):
    im = layer()
    d = ImageDraw.Draw(im)
    cx = W // 2
    base_y = 34
    # blue base
    for i in range(0, 14):
        t = i / 13
        rr = int(10 * scale * (1 - t * 0.5))
        a = int(170 * intense * (1 - t * 0.3))
        d.ellipse([cx - rr, base_y - 4 - t * 8 * scale, cx + rr, base_y + 4 - t * 8 * scale],
                  fill=(70, 150, 230, a))
    # orange outer
    for i in range(0, 18):
        t = i / 17
        rr = int(16 * scale * (1 - t * 0.45))
        a = int(210 * intense * (1 - t * 0.5))
        d.ellipse([cx - rr, base_y - 6 - t * 22 * scale, cx + rr, base_y + 2 - t * 22 * scale],
                  fill=(255, 110, 30, a))
    # yellow core
    for i in range(0, 14):
        t = i / 13
        rr = int(9 * scale * (1 - t * 0.5))
        a = int(230 * intense * (1 - t * 0.3))
        d.ellipse([cx - rr, base_y - 4 - t * 16 * scale, cx + rr, base_y + 2 - t * 16 * scale],
                  fill=(255, 205, 70, a))
    # white hot center
    d.ellipse([cx - 3, base_y - 2, cx + 3, base_y + 3], fill=(255, 245, 210, 230))
    return im


def glow(cx, cy):
    im = layer()
    d = ImageDraw.Draw(im)
    for i in range(40, 0, -2):
        a = int(150 * (1 - i / 40) ** 1.6)
        d.ellipse([cx - i, cy - i, cx + i, cy + i], fill=(255, 150, 60, a))
    return im


def shadow():
    im = layer()
    d = ImageDraw.Draw(im)
    d.ellipse([W // 2 - 22, H - 10, W // 2 + 22, H - 2], fill=(0, 0, 0, 110))
    return im.filter(ImageFilter.GaussianBlur(4))


def compose(layers):
    out = layer()
    for im in layers:
        out.alpha_composite(im)
    return out


def main():
    sh = shadow()
    h = handle()
    f = flame(1.0, 1.0)
    gl = glow(W // 2, 22)
    items = [
        ("bayangan", sh, True),
        ("handle", h, True),
        ("api", f, True),
        ("glow", gl, True),
    ]
    comp = compose([sh, h, f, gl])
    png = os.path.join(OUT, "torch.png")
    comp.save(png)
    psd_items = [{"type": "layer", "name": n, "visible": vis, "image": im, "left": 0, "top": 0} for n, im, vis in items]
    psd = os.path.join(PSD, "torch.psd")
    write_psd(psd, (W, H), psd_items, comp)
    print("OK ->", png, "+", psd)


if __name__ == "__main__":
    main()

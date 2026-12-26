"""Buat gambar helm realistis pakai psdwrite.py — layer per elemen.

Jalankan: python make_helm_psd.py
Hasil: public/assets/kuliner/helm.png (+ helm.psd di assets/psd)
Layer PSD: bayangan, cangkang, brim, busa, tali (editable di Photoshop).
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

W, H = 300, 220
INK = (34, 28, 30, 255)


def layer():
    return Image.new("RGBA", (W, H), (0, 0, 0, 0))


def shell():
    im = layer()
    d = ImageDraw.Draw(im)
    # helmet dome
    pts = []
    for i in range(0, 181):
        t = math.radians(i)
        x = 150 + math.cos(t) * 120
        y = 110 - math.sin(t) * 95
        pts.append((x, y))
    # bottom edge
    for i in range(180, -1, -1):
        t = math.radians(i)
        x = 150 + math.cos(t) * 120
        y = 110 + math.sin(t) * 12
        pts.append((x, y))
    d.polygon(pts, fill=(239, 71, 111, 255), outline=INK)
    # highlight band
    hi = layer()
    hd = ImageDraw.Draw(hi)
    for i in range(0, 181):
        t = math.radians(i)
        x = 150 + math.cos(t) * 100
        y = 95 - math.sin(t) * 80
        hd.ellipse([x - 4, y - 4, x + 4, y + 4], fill=(255, 180, 200, 90))
    im.alpha_composite(hi)
    # vent holes
    for vx in (110, 150, 190):
        d.ellipse([vx - 6, 46, vx + 6, 58], fill=(160, 40, 70, 255), outline=INK, width=2)
    # outline stroke
    d.arc([30, 15, 270, 205], start=180, end=360, fill=INK, width=6)
    d.line([(30, 110), (270, 110)], fill=INK, width=6)
    return im


def brim():
    im = layer()
    d = ImageDraw.Draw(im)
    # lower brim
    d.rounded_rectangle([18, 108, 282, 132], radius=8, fill=(201, 48, 79, 255), outline=INK, width=3)
    # highlight
    d.line([(24, 112), (276, 112)], fill=(255, 170, 190, 140), width=3)
    return im


def foam():
    im = layer()
    d = ImageDraw.Draw(im)
    # inner foam padding
    d.arc([46, 92, 254, 180], start=0, end=180, fill=(240, 236, 228, 255), width=14)
    d.line([(52, 110), (248, 110)], fill=(200, 196, 188, 255), width=6)
    return im


def strap():
    im = layer()
    d = ImageDraw.Draw(im)
    # chin strap
    d.line([(40, 125), (70, 175), (140, 200), (230, 175), (260, 125)], fill=INK, width=7, joint="curve")
    d.line([(40, 125), (70, 175), (140, 200), (230, 175), (260, 125)], fill=(240, 236, 228, 255), width=4, joint="curve")
    # buckle
    d.rectangle([128, 192, 152, 208], fill=(200, 200, 205, 255), outline=INK, width=2)
    return im


def shadow():
    im = layer()
    d = ImageDraw.Draw(im)
    d.ellipse([60, 185, 240, 210], fill=(0, 0, 0, 100))
    return im.filter(ImageFilter.GaussianBlur(6))


def compose(layers):
    out = layer()
    for im in layers:
        out.alpha_composite(im)
    return out


def main():
    sh = shadow()
    sh_ = shell()
    br = brim()
    fm = foam()
    st = strap()
    items = [
        ("bayangan", sh, True),
        ("cangkang", sh_, True),
        ("brim", br, True),
        ("busa", fm, True),
        ("tali", st, True),
    ]
    comp = compose([sh, sh_, br, fm, st])
    png = os.path.join(OUT, "helm.png")
    comp.save(png)
    psd_items = [{"type": "layer", "name": n, "visible": vis, "image": im, "left": 0, "top": 0} for n, im, vis in items]
    psd = os.path.join(PSD, "helm.psd")
    write_psd(psd, (W, H), psd_items, comp)
    print("OK ->", png, "+", psd)


if __name__ == "__main__":
    main()

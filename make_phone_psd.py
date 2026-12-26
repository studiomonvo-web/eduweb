"""Buat gambar HP (smartphone) realistis pakai psdwrite.py — layer per elemen.

Jalankan: python make_phone_psd.py
Hasil: public/assets/kuliner/phone.png (+ phone.psd di assets/psd)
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

W, H = 120, 210
INK = (34, 28, 30, 255)


def layer():
    return Image.new("RGBA", (W, H), (0, 0, 0, 0))


def shadow():
    im = layer()
    d = ImageDraw.Draw(im)
    d.ellipse([24, H - 18, W - 24, H - 2], fill=(0, 0, 0, 110))
    return im.filter(ImageFilter.GaussianBlur(6))


def body():
    im = layer()
    d = ImageDraw.Draw(im)
    # phone body (rounded rect)
    x0, y0, x1, y1 = 8, 4, W - 8, H - 4
    d.rounded_rectangle([x0, y0, x1, y1], radius=18, fill=(40, 44, 52, 255), outline=(20, 22, 28, 255), width=3)
    # side highlight
    hi = layer()
    hd = ImageDraw.Draw(hi)
    hd.rounded_rectangle([x0 + 3, y0 + 6, x0 + 9, y1 - 6], radius=4, fill=(90, 96, 108, 90))
    im.alpha_composite(hi)
    # antenna lines (top/bottom)
    for yy in (y0 + 6, y1 - 6):
        d.line([(x0 + 14, yy), (x1 - 14, yy)], fill=(60, 64, 72, 180), width=1)
    return im


def screen():
    im = layer()
    d = ImageDraw.Draw(im)
    x0, y0, x1, y1 = 14, 20, W - 14, H - 30
    d.rounded_rectangle([x0, y0, x1, y1], radius=12, fill=(90, 180, 220, 255), outline=(20, 22, 28, 255), width=2)
    # wallpaper gradient-ish bands
    for i in range(6):
        t = i / 5
        c = (120 - i * 8, 200 - i * 6, 235 - i * 4, 60)
        d.rectangle([x0 + 2, y0 + (y1 - y0) * t, x1 - 2, y0 + (y1 - y0) * (t + 0.2)], fill=c)
    # lock icon-ish small circle
    cx, cy = W // 2, y0 + 26
    d.ellipse([cx - 6, cy - 6, cx + 6, cy + 6], fill=(255, 255, 255, 180))
    return im


def camera():
    im = layer()
    d = ImageDraw.Draw(im)
    cx, cy = W // 2, 11
    d.ellipse([cx - 4, cy - 4, cx + 4, cy + 4], fill=(20, 22, 28, 255), outline=(60, 64, 72, 255), width=1)
    d.ellipse([cx - 1, cy - 1, cx + 1, cy + 1], fill=(90, 100, 120, 255))
    return im


def homebtn():
    im = layer()
    d = ImageDraw.Draw(im)
    cx, cy = W // 2, H - 14
    d.ellipse([cx - 9, cy - 9, cx + 9, cy + 9], fill=(60, 64, 72, 255), outline=(20, 22, 28, 255), width=2)
    d.ellipse([cx - 5, cy - 5, cx + 5, cy + 5], fill=(90, 96, 108, 180))
    return im


def compose(layers):
    out = layer()
    for im in layers:
        out.alpha_composite(im)
    return out


def main():
    sh = shadow()
    bd = body()
    sc = screen()
    cm = camera()
    hb = homebtn()
    items = [
        ("bayangan", sh, True),
        ("body", bd, True),
        ("layar", sc, True),
        ("kamera", cm, True),
        ("tombol", hb, True),
    ]
    comp = compose([sh, bd, sc, cm, hb])
    png = os.path.join(OUT, "phone.png")
    comp.save(png)
    psd_items = [{"type": "layer", "name": n, "visible": vis, "image": im, "left": 0, "top": 0} for n, im, vis in items]
    psd = os.path.join(PSD, "phone.psd")
    write_psd(psd, (W, H), psd_items, comp)
    print("OK ->", png, "+", psd)


if __name__ == "__main__":
    main()

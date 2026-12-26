"""Buat gambar kompor (stove) realistis pakai psdwrite.py — layer per elemen.

Jalankan: python make_kompor_psd.py
Hasil: public/assets/kuliner/kompor.png (+ kompor.psd di assets/psd)
Layer PSD: bayangan, badan, grate, burner, api, knob, uap, glow (editable di Photoshop).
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

W, H = 440, 160
INK = (34, 28, 30, 255)


def layer():
    return Image.new("RGBA", (W, H), (0, 0, 0, 0))


def radial_glow(cx, cy, r, col, alpha=1.0):
    im = layer()
    d = ImageDraw.Draw(im)
    for i in range(r, 0, -2):
        a = int(255 * alpha * (1 - i / r) ** 1.6)
        c = col[:3] + (min(255, a),)
        d.ellipse([cx - i, cy - i, cx + i, cy + i], fill=c)
    return im


def body():
    im = layer()
    d = ImageDraw.Draw(im)
    # stove top panel (metal) with rounded corners
    r = 14
    x0, y0, x1, y1 = 10, 22, W - 10, H - 12
    d.rounded_rectangle([x0, y0, x1, y1], radius=r, fill=(78, 82, 90, 255), outline=(40, 42, 48, 255), width=3)
    # subtle top highlight band
    hi = layer()
    hd = ImageDraw.Draw(hi)
    hd.rounded_rectangle([x0 + 3, y0 + 3, x1 - 3, y0 + 26], radius=8, fill=(120, 126, 136, 90))
    im.alpha_composite(hi)
    # side shadow (bottom)
    sh = layer()
    sd = ImageDraw.Draw(sh)
    sd.rounded_rectangle([x0 + 2, y1 - 16, x1 - 2, y1 - 2], radius=6, fill=(30, 32, 38, 120))
    im.alpha_composite(sh)
    # texture: fine speckles
    import random
    random.seed(3)
    for _ in range(260):
        px = random.randint(x0 + 4, x1 - 4)
        py = random.randint(y0 + 4, y1 - 4)
        v = random.randint(55, 95)
        d.point((px, py), fill=(v, v + 4, v + 8, 60))
    # burner well (recessed circle) centered left
    cx, cy = 150, (y0 + y1) // 2 + 4
    d.ellipse([cx - 62, cy - 62, cx + 62, cy + 62], fill=(52, 54, 60, 255), outline=(30, 32, 38, 255), width=2)
    # inner well
    d.ellipse([cx - 52, cy - 52, cx + 52, cy + 52], fill=(40, 42, 48, 255))
    return im, (cx, cy)


def grate(cx, cy):
    im = layer()
    d = ImageDraw.Draw(im)
    # iron grate: outer ring + radial bars + cross
    R = 58
    d.ellipse([cx - R, cy - R, cx + R, cy + R], outline=(22, 22, 26, 255), width=6, fill=None)
    for a in range(0, 360, 30):
        rad = math.radians(a)
        x1 = cx + math.cos(rad) * (R - 4)
        y1 = cy + math.sin(rad) * (R - 4)
        x2 = cx + math.cos(rad) * 12
        y2 = cy + math.sin(rad) * 12
        d.line([(x1, y1), (x2, y2)], fill=(22, 22, 26, 255), width=5)
    # cross bars
    for ang in (45, 135):
        rad = math.radians(ang)
        d.line([(cx + math.cos(rad) * (R - 6), cy + math.sin(rad) * (R - 6)),
                (cx - math.cos(rad) * (R - 6), cy - math.sin(rad) * (R - 6))],
               fill=(22, 22, 26, 255), width=5)
    # center cap
    d.ellipse([cx - 11, cy - 11, cx + 11, cy + 11], fill=(30, 30, 34, 255), outline=(10, 10, 12, 255), width=2)
    return im


def burner(cx, cy):
    im = layer()
    d = ImageDraw.Draw(im)
    # brass burner head (ring with holes)
    r = 26
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(150, 110, 55, 255), outline=(90, 62, 30, 255), width=3)
    d.ellipse([cx - r + 6, cy - r + 6, cx + r - 6, cy + r - 6], fill=(120, 84, 40, 255))
    # gas holes
    for a in range(0, 360, 24):
        rad = math.radians(a)
        hx = cx + math.cos(rad) * (r - 9)
        hy = cy + math.sin(rad) * (r - 9)
        d.ellipse([hx - 2, hy - 2, hx + 2, hy + 2], fill=(40, 28, 16, 255))
    return im


def flame(cx, cy, scale=1.0, intense=0.8):
    im = layer()
    d = ImageDraw.Draw(im)
    # blue base
    for i in range(0, 12):
        t = i / 11
        rr = int(18 * scale * (1 - t * 0.6))
        a = int(180 * intense * (1 - t * 0.4))
        d.ellipse([cx - rr, cy - 6 - t * 6 * scale, cx + rr, cy + 6 - t * 6 * scale],
                  fill=(60, 140, 220, a))
    # orange outer
    for i in range(0, 16):
        t = i / 15
        rr = int(26 * scale * (1 - t * 0.5))
        a = int(200 * intense * (1 - t * 0.5))
        d.ellipse([cx - rr, cy - 10 - t * 14 * scale, cx + rr, cy + 4 - t * 14 * scale],
                  fill=(255, 120, 30, a))
    # yellow core
    for i in range(0, 10):
        t = i / 9
        rr = int(14 * scale * (1 - t * 0.6))
        a = int(230 * intense * (1 - t * 0.3))
        d.ellipse([cx - rr, cy - 6 - t * 8 * scale, cx + rr, cy + 2 - t * 8 * scale],
                  fill=(255, 210, 80, a))
    # white hot center
    d.ellipse([cx - 5, cy - 4, cx + 5, cy + 4], fill=(255, 245, 200, 220))
    return im


def knob():
    im = layer()
    d = ImageDraw.Draw(im)
    kx, ky = W - 78, H // 2 + 6
    # knob base
    d.ellipse([kx - 26, ky - 26, kx + 26, ky + 26], fill=(60, 62, 68, 255), outline=(30, 32, 38, 255), width=3)
    d.ellipse([kx - 20, ky - 20, kx + 20, ky + 20], fill=(92, 96, 104, 255))
    # indicator line (pointing to "on")
    d.line([(kx, ky - 16), (kx, ky - 6)], fill=(230, 200, 90, 255), width=3)
    d.ellipse([kx - 3, ky - 20, kx + 3, ky - 14], fill=(230, 200, 90, 255))
    # label
    d.text((kx - 12, ky + 30), "ON", fill=(200, 200, 200, 220))
    return im


def steam_layer():
    im = layer()
    d = ImageDraw.Draw(im)
    cx = 150
    for i in range(5):
        t = i / 4
        x = cx + math.sin(t * math.pi * 2) * 18
        y = 30 - t * 40
        r = 6 + t * 10
        d.ellipse([x - r, y - r, x + r, y + r], fill=(230, 230, 235, int(120 * (1 - t))))
    return im


def glow_layer(cx, cy):
    return radial_glow(cx, cy, 90, (255, 150, 60), 0.55)


def shadow_layer(cx, cy):
    im = layer()
    d = ImageDraw.Draw(im)
    d.ellipse([cx - 70, cy + 50, cx + 70, cy + 80], fill=(0, 0, 0, 90))
    return im.filter(ImageFilter.GaussianBlur(8))


def compose(layers):
    out = layer()
    for im in layers:
        out.alpha_composite(im)
    return out


def make_variant(name, flame_scale, flame_intense, steam_vis, glow_vis):
    body_im, (cx, cy) = body()
    g = grate(cx, cy)
    b = burner(cx, cy)
    f = flame(cx, cy, flame_scale, flame_intense)
    k = knob()
    st = steam_layer()
    gl = glow_layer(cx, cy)
    sh = shadow_layer(cx, cy)

    items = [
        ("bayangan", sh, True),
        ("badan", body_im, True),
        ("grate", g, True),
        ("burner", b, True),
        ("api", f, flame_scale > 0),
        ("knob", k, True),
        ("uap", st, steam_vis),
        ("glow", gl, glow_vis),
    ]
    comp_layers = [sh, body_im, g, b]
    if flame_scale > 0:
        comp_layers.append(f)
    comp_layers.append(k)
    if steam_vis:
        comp_layers.append(st)
    if glow_vis:
        comp_layers.append(gl)
    comp = compose(comp_layers)

    png = os.path.join(OUT, name + ".png")
    comp.save(png)
    psd_items = [{"type": "layer", "name": n, "visible": vis, "image": im, "left": 0, "top": 0} for n, im, vis in items]
    psd = os.path.join(PSD, name + ".psd")
    write_psd(psd, (W, H), psd_items, comp)
    print("OK ->", png, "+", psd)


def main():
    # main lit stove
    make_variant("kompor", 1.0, 0.9, True, True)
    # cold (no flame)
    make_variant("kompor_off", 0.0, 0.0, False, False)


if __name__ == "__main__":
    main()

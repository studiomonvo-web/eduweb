"""Buat prop sepatu bertali pakai psdwrite.py — sprite PNG per state + PSD berlayer.

Jalankan:  python make_sepatu_psd.py
Hasil: public/assets/objekt/sepatu/state_awal.png   (tali longgar, ujung menjuntai)
       public/assets/objekt/sepatu/state_silang.png (tali bersilang sekali)
       public/assets/objekt/sepatu/state_tarik.png  (silang ditarik kencang)
       public/assets/objekt/sepatu/state_pita.png   (pita + simpul ganda)
       assets/obj_sepatu.psd                        (PSD layered via psdwrite.py)
"""
import math
import os

from PIL import Image, ImageDraw

import psdwrite

HERE = os.path.dirname(os.path.abspath(__file__))
INK = (58, 59, 54, 255)
RED = (239, 71, 111, 255)
DARKRED = (201, 48, 79, 255)
PINK = (255, 143, 168, 255)
YELLOW = (255, 209, 102, 255)
CREAM = (255, 244, 214, 255)
SOLE = (255, 255, 255, 255)
SHADOWC = (58, 43, 69, 70)

S = 2            # supersample
W, H = 640 * S, 420 * S


def P(pts):
    return [(x * S, y * S) for x, y in pts]


def blank():
    return Image.new("RGBA", (W, H), (0, 0, 0, 0))


def poly(d, pts, fill=None, out=INK, wd=6):
    d.polygon(P(pts), fill=fill, outline=out, width=wd * S)


def lace(d, pts, wd=9):
    """Tali krem dengan outline tinta di bawahnya (gaya kertas potong)."""
    d.line(P(pts), fill=INK, width=(wd + 7) * S, joint="curve")
    d.line(P(pts), fill=CREAM, width=wd * S, joint="curve")


def lace_bar(d, a, b, sag=6):
    m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag)
    lace(d, [a, m, b])


# ---- strip lidah mengikuti lereng vamp: TL/TR atas (pergelangan) -> BL/BR bawah (arah jari) ----
TL, TR, BL, BR = (238, 132), (326, 120), (398, 262), (442, 250)
TS = [0, .25, .5, .75, 1.0]


def rail(t, side):
    if side < 0:
        return (TL[0] + (BL[0] - TL[0]) * t + 15, TL[1] + (BL[1] - TL[1]) * t + 5)
    return (TR[0] + (BR[0] - TR[0]) * t - 15, TR[1] + (BR[1] - TR[1]) * t + 5)


LFT = [rail(t, -1) for t in TS]
RGT = [rail(t, 1) for t in TS]


def buat_base():
    im = blank()
    d = ImageDraw.Draw(im)
    # bayangan tanah
    d.ellipse([70 * S, 352 * S, 582 * S, 380 * S], fill=SHADOWC)
    # sol putih
    d.rounded_rectangle([54 * S, 310 * S, 612 * S, 352 * S], radius=16 * S,
                        fill=SOLE, outline=INK, width=6 * S)
    d.rectangle([66 * S, 326 * S, 600 * S, 338 * S], fill=RED)
    # badan sepatu
    poly(d, [(70, 318), (70, 228), (118, 162), (210, 122), (298, 116),
             (350, 146), (428, 202), (548, 260), (600, 300), (606, 318)], fill=RED, wd=7)
    # ujung depan (toe cap) pink
    poly(d, [(452, 232), (552, 278), (600, 300), (606, 318), (452, 318)], fill=PINK, wd=5)
    # lubang kaki gelap di belakang lidah
    d.ellipse([232 * S, 118 * S, 338 * S, 160 * S], fill=(58, 43, 53, 255), outline=INK, width=5 * S)
    # lidah kuning (strip mengikuti vamp)
    poly(d, [TL, TR, BR, BL], fill=YELLOW, wd=6)
    # lubang tali (eyelet) di kedua tepi strip
    for t in TS:
        for side in (-1, 1):
            x, y = rail(t, side)
            d.ellipse([(x - 7) * S, (y - 7) * S, (x + 7) * S, (y + 7) * S], fill=INK)
            d.ellipse([(x - 3) * S, (y - 3) * S, (x + 3) * S, (y + 3) * S], fill=(255, 255, 255, 255))
    return im


def lace_awal(d):
    for i in range(5):
        lace_bar(d, LFT[i], RGT[i], sag=4)
    lace(d, [LFT[0], (LFT[0][0] - 14, LFT[0][1] + 26), (LFT[0][0] - 6, LFT[0][1] + 52)])
    lace(d, [RGT[0], (RGT[0][0] + 18, RGT[0][1] + 22), (RGT[0][0] + 24, RGT[0][1] + 48)])


def lace_silang(d, tarik=False):
    sag = 1 if tarik else 5
    for i in range(4):
        lace_bar(d, LFT[i], RGT[i + 1], sag=sag)
        lace_bar(d, RGT[i], LFT[i + 1], sag=sag)
    lace_bar(d, LFT[4], RGT[4], sag=sag)


def lace_tarik(d):
    lace_silang(d, tarik=True)
    lace(d, [LFT[0], (LFT[0][0] - 40, LFT[0][1] + 8), (LFT[0][0] - 68, LFT[0][1] + 22)])
    lace(d, [RGT[0], (RGT[0][0] + 38, RGT[0][1] + 2), (RGT[0][0] + 66, RGT[0][1] + 14)])


def lace_pita(d):
    lace_silang(d, tarik=True)
    cx, cy = 281, 116

    def loop(cxp, cyp, rx, ry, rot):
        pts = []
        for k in range(25):
            a = 2 * math.pi * k / 24
            x = rx * math.cos(a)
            y = ry * math.sin(a)
            pts.append((cxp + x * math.cos(rot) - y * math.sin(rot),
                        cyp + x * math.sin(rot) + y * math.cos(rot)))
        lace(d, pts, wd=10)

    lace(d, [(cx, cy - 2), (cx - 30, cy - 10)], wd=10)
    lace(d, [(cx, cy - 2), (cx + 30, cy - 10)], wd=10)
    loop(cx - 40, cy - 12, 36, 17, -0.3)
    loop(cx + 40, cy - 12, 36, 17, 0.3)
    # ujung pita menjuntai lalu simpul di tengah
    lace(d, [(cx - 8, cy + 4), (cx - 26, cy + 30), (cx - 18, cy + 54)], wd=10)
    lace(d, [(cx + 8, cy + 4), (cx + 28, cy + 28), (cx + 22, cy + 50)], wd=10)
    d.ellipse([(cx - 15) * S, (cy - 18) * S, (cx + 15) * S, (cy + 12) * S],
              fill=CREAM, outline=INK, width=6 * S)
    # simpul ganda: pita pengunci melintang di atas simpul
    d.rounded_rectangle([(cx - 22) * S, (cy - 8) * S, (cx + 22) * S, (cy + 6) * S],
                        radius=6 * S, fill=DARKRED, outline=INK, width=5 * S)


def main():
    base = buat_base()
    states = [("awal", lace_awal), ("silang", lace_silang), ("tarik", lace_tarik), ("pita", lace_pita)]
    lace_layers = {}
    for name, fn in states:
        im = blank()
        d = ImageDraw.Draw(im)
        fn(d)
        lace_layers[name] = im

    outdir = os.path.join(HERE, "public", "assets", "objekt", "sepatu")
    os.makedirs(outdir, exist_ok=True)
    for name, _ in states:
        comp = base.copy()
        comp.alpha_composite(lace_layers[name])
        comp = comp.resize((640, 420), Image.LANCZOS)
        p = os.path.join(outdir, "state_" + name + ".png")
        comp.save(p)
        print("OK ->", p)

    def layer(img, name, vis=True):
        return {"type": "layer", "image": img, "left": 0, "top": 0, "name": name, "visible": vis}

    items = [layer(base, "sepatu_base")]
    for name, _ in states:
        items.append(layer(lace_layers[name], "lace_" + name, vis=(name == "pita")))
    comp = base.copy()
    comp.alpha_composite(lace_layers["pita"])
    psd_dir = os.path.join(HERE, "assets")
    os.makedirs(psd_dir, exist_ok=True)
    psd = os.path.join(psd_dir, "obj_sepatu.psd")
    psdwrite.write_psd(psd, (W, H), items, comp)
    print("OK ->", psd)


if __name__ == "__main__":
    main()

"""Ikon Lab 50: digambar PIL gaya make_objects_png.py (outline tinta, flat, gloss),
disimpan PNG transparan per ikon di assets/lab50/, plus satu PSD berlayer via psdwrite.py.
Jalankan: python make_lab50_icons.py
"""
import math, os
import numpy as np
from PIL import Image, ImageDraw
import psdwrite

INK = (58, 43, 53, 255)
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "assets", "lab50")
os.makedirs(OUT, exist_ok=True)
WID = 9

def gloss(d, box):
    d.ellipse(box, fill=(255, 255, 255, 100))

def base():
    im = Image.new("RGBA", (256, 256), (0, 0, 0, 0))
    return im, ImageDraw.Draw(im)

def outline_mask(im, mask):
    """Cat tepi siluet mask dengan tinta (untuk bentuk gabungan: awan/apel)."""
    a = np.array(im); m = np.array(mask) > 0
    er = m.copy()
    for _ in range(4):
        p = np.pad(er, 1, mode="edge")
        er = p[1:-1, 1:-1] & p[:-2, 1:-1] & p[2:, 1:-1] & p[1:-1, :-2] & p[1:-1, 2:]
    a[m & ~er] = INK
    return Image.fromarray(a)

def matahari():
    im, d = base()
    for i in range(8):
        a = i * math.pi / 4
        tip = (128 + 108 * math.cos(a), 128 + 108 * math.sin(a))
        l = (128 + 52 * math.cos(a - .32), 128 + 52 * math.sin(a - .32))
        r = (128 + 52 * math.cos(a + .32), 128 + 52 * math.sin(a + .32))
        d.polygon([l, tip, r], fill=(255, 210, 63, 255), outline=INK, width=WID)
    d.ellipse([66, 66, 190, 190], fill=(255, 210, 63, 255), outline=INK, width=WID)
    d.ellipse([92, 92, 164, 164], fill=(255, 224, 102, 255))
    gloss(d, [88, 80, 122, 104])
    return im

def awan():
    im, d = base()
    mask = Image.new("L", (256, 256), 0); md = ImageDraw.Draw(mask)
    for box in ([28, 118, 228, 196], [62, 78, 168, 180], [128, 96, 228, 186], [28, 150, 228, 196]):
        md.ellipse(box, fill=255)
    m = np.array(mask) > 0
    arr = np.zeros((256, 256, 4), np.uint8); arr[m] = (255, 255, 255, 255)
    sh = np.zeros((256, 256, 4), np.uint8)
    sd = ImageDraw.Draw(Image.fromarray(sh, "RGBA"))
    sd.ellipse([30, 160, 226, 210], fill=(190, 225, 245, 255))
    sh = np.array(sh); arr[m & (sh[:, :, 3] > 0)] = (190, 225, 245, 255)
    return outline_mask(Image.fromarray(arr), mask)

def pohon():
    # seperti tree_bulat.png lama: kanopi SATU siluet bergelombang + batang meruncing
    im, d = base()
    mask = Image.new("L", (256, 256), 0); md = ImageDraw.Draw(mask)
    for (x, y, r) in [(128, 104, 64), (76, 118, 36), (180, 118, 36), (94, 76, 38), (162, 76, 38), (94, 144, 32), (162, 144, 32), (128, 150, 40)]:
        md.ellipse([x - r, y - r, x + r, y + r], fill=255)
    m = np.array(mask) > 0
    arr = np.zeros((256, 256, 4), np.uint8); arr[m] = (76, 175, 125, 255)
    out = outline_mask(Image.fromarray(arr), mask)
    d = ImageDraw.Draw(out)
    # batang meruncing + akar
    d.polygon([(116, 158), (140, 158), (148, 240), (108, 240)], fill=(165, 110, 62, 255), outline=INK, width=WID)
    d.line([(124, 176), (122, 228)], fill=(122, 82, 43, 255), width=6)
    d.line([(136, 176), (140, 224)], fill=(122, 82, 43, 255), width=6)
    # daun-daun kecil lebih terang di kanopi (bintik ala tree_bulat)
    for (x, y, a) in [(92, 86, -30), (150, 70, 20), (176, 108, 40), (108, 128, -20), (146, 132, 30), (84, 138, 10), (168, 152, -35), (122, 100, 15)]:
        ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
        pts = []
        for t in np.linspace(0, 2 * math.pi, 17):
            ex, ey = 13 * math.cos(t), 7 * math.sin(t)
            pts.append((x + ex * ca - ey * sa, y + ex * sa + ey * ca))
        d.polygon(pts, fill=(140, 220, 165, 255))
    for (x, y) in [(104, 118), (158, 96), (130, 150)]:
        d.ellipse([x - 4, y - 4, x + 4, y + 4], fill=(255, 255, 255, 220))
    return out

def kupu(warna):
    im, d = base()
    def wing(cx, cy, rx, ry, ang, fill):
        pts = []
        ca, sa = math.cos(ang), math.sin(ang)
        for t in np.linspace(0, 2 * math.pi, 25):
            ex, ey = rx * math.cos(t), ry * math.sin(t)
            pts.append((cx + ex * ca - ey * sa, cy + ex * sa + ey * ca))
        d.polygon(pts, fill=fill, outline=INK, width=7)
    bawah = tuple(min(255, c + 40) for c in warna[:3]) + (255,)
    wing(88, 92, 46, 30, -0.6, warna); wing(168, 92, 46, 30, 0.6, warna)
    wing(92, 152, 34, 24, 0.7, bawah); wing(164, 152, 34, 24, -0.7, bawah)
    d.ellipse([120, 70, 136, 190], fill=INK)
    d.ellipse([118, 52, 138, 74], fill=INK)
    d.line([(124, 56), (104, 30)], fill=INK, width=5); d.line([(132, 56), (152, 30)], fill=INK, width=5)
    d.ellipse([100, 26, 110, 36], fill=INK); d.ellipse([146, 26, 156, 36], fill=INK)
    d.ellipse([76, 78, 92, 94], fill=(255, 255, 255, 200)); d.ellipse([164, 78, 180, 94], fill=(255, 255, 255, 200))
    return im

def rumah():
    im, d = base()
    d.rectangle([64, 128, 192, 228], fill=(255, 244, 214, 255), outline=INK, width=WID)
    d.polygon([(44, 136), (128, 56), (212, 136)], fill=(239, 71, 111, 255), outline=INK, width=WID)
    d.rectangle([110, 170, 146, 228], fill=(181, 122, 63, 255), outline=INK, width=WID)
    d.rectangle([76, 148, 102, 178], fill=(123, 223, 242, 255), outline=INK, width=7)
    d.rectangle([154, 148, 180, 178], fill=(123, 223, 242, 255), outline=INK, width=7)
    gloss(d, [84, 84, 128, 104])
    return im

def bunga():
    im, d = base()
    d.line([(128, 148), (128, 242)], fill=(87, 180, 126, 255), width=11)
    d.ellipse([132, 188, 186, 216], fill=(111, 199, 143, 255), outline=INK, width=7)
    for i in range(6):
        a = i * math.pi / 3 - math.pi / 2
        x, y = 128 + 40 * math.cos(a), 96 + 40 * math.sin(a)
        d.ellipse([x - 27, y - 27, x + 27, y + 27], fill=(255, 143, 168, 255), outline=INK, width=WID)
    d.ellipse([100, 68, 156, 124], fill=(255, 210, 63, 255), outline=INK, width=WID)
    return im

def ikan():
    im, d = base()
    d.polygon([(162, 98), (218, 72), (206, 128), (218, 184), (162, 158)], fill=(77, 208, 225, 255), outline=INK, width=WID)
    d.polygon([(36, 128), (94, 80), (168, 92), (196, 128), (168, 164), (94, 176)], fill=(123, 223, 242, 255), outline=INK, width=WID)
    d.arc([78, 92, 126, 164], start=100, end=260, fill=INK, width=7)
    d.ellipse([80, 112, 98, 130], fill=INK)
    gloss(d, [96, 92, 130, 108])
    return im

def apel():
    im, d = base()
    mask = Image.new("L", (256, 256), 0); md = ImageDraw.Draw(mask)
    for box in ([48, 92, 150, 228], [106, 92, 208, 228], [68, 118, 188, 236]):
        md.ellipse(box, fill=255)
    m = np.array(mask) > 0
    arr = np.zeros((256, 256, 4), np.uint8); arr[m] = (239, 71, 111, 255)
    out = outline_mask(Image.fromarray(arr), mask)
    d = ImageDraw.Draw(out)
    d.line([(130, 96), (118, 52)], fill=(122, 82, 43, 255), width=10)
    d.polygon([(126, 76), (172, 48), (184, 74), (140, 96)], fill=(87, 180, 126, 255), outline=INK, width=7)
    gloss(d, [76, 112, 110, 148])
    return out

def pisang():
    im, d = base()
    pts = []
    for i in range(21):
        a = math.radians(200 - i * 7.5)
        pts.append((128 + 92 * math.cos(a), 108 + 88 * math.sin(a)))
    for i in range(20, -1, -1):
        a = math.radians(200 - i * 7.5)
        pts.append((128 + 58 * math.cos(a), 104 + 56 * math.sin(a)))
    d.polygon(pts, fill=(255, 210, 63, 255), outline=INK, width=WID)
    d.polygon([(196, 52), (216, 66), (200, 84), (186, 68)], fill=(122, 82, 43, 255), outline=INK, width=6)
    return im

def wortel():
    im, d = base()
    d.polygon([(74, 102), (182, 102), (128, 240)], fill=(255, 159, 104, 255), outline=INK, width=WID)
    for y in (140, 172, 202):
        d.line([(102, y), (128, y + 8)], fill=(217, 108, 48, 255), width=7)
    for (x, y, r) in [(92, 72, 30), (128, 56, 34), (164, 72, 30)]:
        d.ellipse([x - r, y - r * .6, x + r, y + r * .6], fill=(87, 180, 126, 255), outline=INK, width=7)
    gloss(d, [96, 112, 122, 140])
    return im

def daun():
    im, d = base()
    pts = []
    for i in range(15):
        t = i / 14; pts.append((44 + 168 * t, 190 - 150 * math.sin(t * math.pi) ** .8 - 40 * t))
    for i in range(14, -1, -1):
        t = i / 14; pts.append((44 + 168 * t, 190 - 26 * math.sin(t * math.pi)))
    d.polygon(pts, fill=(111, 199, 143, 255), outline=INK, width=WID)
    d.line([(56, 182), (204, 58)], fill=(46, 140, 84, 255), width=8)
    return im

def kucing():
    im, d = base()
    d.polygon([(64, 98), (50, 30), (112, 56)], fill=(242, 165, 65, 255), outline=INK, width=WID)
    d.polygon([(192, 98), (206, 30), (144, 56)], fill=(242, 165, 65, 255), outline=INK, width=WID)
    d.polygon([(72, 84), (64, 52), (96, 66)], fill=(255, 143, 168, 255))
    d.polygon([(184, 84), (192, 52), (160, 66)], fill=(255, 143, 168, 255))
    d.ellipse([48, 66, 208, 226], fill=(242, 165, 65, 255), outline=INK, width=WID)
    d.ellipse([86, 158, 170, 214], fill=(255, 244, 214, 255))
    d.ellipse([94, 122, 114, 144], fill=INK); d.ellipse([142, 122, 162, 144], fill=INK)
    d.polygon([(118, 158), (138, 158), (128, 172)], fill=(255, 107, 143, 255), outline=INK, width=5)
    for yy in (150, 166, 182):
        d.line([(52, yy), (96, yy + 4)], fill=INK, width=5)
        d.line([(204, yy), (160, yy + 4)], fill=INK, width=5)
    gloss(d, [76, 84, 108, 106])
    return im

def balon():
    im, d = base()
    d.ellipse([62, 28, 194, 182], fill=(239, 71, 111, 255), outline=INK, width=WID)
    d.polygon([(118, 180), (138, 180), (128, 198)], fill=(239, 71, 111, 255), outline=INK, width=7)
    pts = [(128 + 14 * math.sin(i), 198 + i * 3) for i in range(16)]
    d.line(pts, fill=INK, width=5)
    gloss(d, [84, 52, 118, 92])
    return im

def bintang():
    im, d = base()
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5; r = 102 if i % 2 == 0 else 44
        pts.append((128 + r * math.cos(a), 128 + r * math.sin(a)))
    d.polygon(pts, fill=(255, 210, 63, 255), outline=INK, width=WID)
    gloss(d, [104, 78, 130, 100])
    return im

def paw():
    im, d = base()
    for (x, y, rx, ry) in [(56, 96, 24, 30), (96, 66, 24, 32), (142, 62, 24, 32), (182, 92, 24, 30)]:
        d.ellipse([x - rx, y - ry, x + rx, y + ry], fill=(201, 138, 107, 255), outline=INK, width=WID)
    d.ellipse([72, 130, 184, 222], fill=(201, 138, 107, 255), outline=INK, width=WID)
    return im

def berlian():
    im, d = base()
    d.polygon([(128, 228), (56, 112), (86, 54), (170, 54), (200, 112)], fill=(123, 223, 242, 255), outline=INK, width=WID)
    d.polygon([(86, 54), (170, 54), (152, 102), (104, 102)], fill=(189, 239, 255, 255), outline=INK, width=6)
    d.line([(104, 102), (128, 228)], fill=(255, 255, 255, 255), width=6)
    d.line([(152, 102), (128, 228)], fill=(255, 255, 255, 255), width=6)
    d.line([(56, 112), (200, 112)], fill=(255, 255, 255, 255), width=6)
    gloss(d, [94, 66, 124, 86])
    return im

ICONS = {
    "matahari": matahari, "awan": awan, "pohon": pohon, "rumah": rumah, "bunga": bunga,
    "ikan": ikan, "apel": apel, "pisang": pisang, "wortel": wortel, "daun": daun,
    "kucing": kucing, "balon": balon, "bintang": bintang, "paw": paw, "berlian": berlian,
    "kupu_pink": lambda: kupu((255, 143, 168, 255)), "kupu_biru": lambda: kupu((123, 223, 242, 255)),
}

if __name__ == "__main__":
    sheet = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    items = []
    for i, (name, fn) in enumerate(ICONS.items()):
        im = fn(); im.save(os.path.join(OUT, name + ".png"))
        x, y = (i % 4) * 256, (i // 4) * 256
        sheet.alpha_composite(im, (x, y))
        items.append({"type": "layer", "name": name, "visible": True, "left": x, "top": y, "image": im})
        print("OK", name)
    psdwrite.write_psd(os.path.join(HERE, "assets", "lab50_icons.psd"), (1024, 1024), items, sheet)
    print("OK lab50_icons.psd + ", len(ICONS), "PNG di assets/lab50/")

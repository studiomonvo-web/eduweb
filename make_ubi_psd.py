"""Buat ulang gambar ubi (semua state) pakai psdwrite.py — layer per elemen seperti pipeline sprite lama.

Jalankan:  python make_ubi_psd.py
Hasil per state di assets/objekt/ubi/:
  PNG 512x512 (dipakai game, nama & posisi gambar sama dengan sebelumnya — kode game tidak berubah)
  PSD berlayer (kulit_bawah, kulit, daging, serat, highlight, uap, tiup) yang bisa diedit di Photoshop.
Siluet ubi dibuat IDENTIK untuk semua state (versi lama bentuknya berubah antar-state); yang berubah
hanya layer: panas = +uap, dingin = tanpa uap/daging, digigit = +daging gigitan di ujung kanan.

Layer daging selalu ada di PSD (visible hanya di state digigit) supaya bisa dihidupkan manual.
"""
import math
import os

from PIL import Image, ImageDraw

from psdwrite import write_psd

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "assets", "objekt", "ubi")
W = H = 512
INK = (46, 26, 44, 255)
SKIN = (165, 76, 101, 255)
SHADE = (126, 52, 76, 255)
FLESH = (247, 201, 116, 255)
FLESH_D = (232, 171, 84, 255)
TRIM = (96, 44, 62, 255)


def bez(p0, p1, p2, n=24):
    pts = []
    for i in range(n + 1):
        t = i / n
        x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0]
        y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1]
        pts.append((x, y))
    return pts


def siluet():
    """Outline ubi: bulat di kiri, meruncing ke ujung kanan. Sekitar x 108..405, y 262..410."""
    top = (bez((108, 335), (118, 272), (205, 263), 14)
           + bez((205, 263), (300, 256), (368, 288), 12)[1:]
           + bez((368, 288), (398, 308), (405, 332), 8)[1:])
    bot = (bez((405, 332), (396, 368), (345, 394), 10)[1:]
           + bez((345, 394), (255, 416), (175, 406), 12)[1:]
           + bez((175, 406), (118, 396), (108, 335), 12)[1:])
    return top + bot


def layer():
    return Image.new("RGBA", (W, H), (0, 0, 0, 0))


def kulit_bawah():
    im = layer(); d = ImageDraw.Draw(im)
    pts = [(x, y + 11) for x, y in siluet()]
    d.polygon(pts, fill=SHADE)
    return im


def kulit():
    im = layer(); d = ImageDraw.Draw(im)
    pts = siluet()
    d.polygon(pts, fill=SKIN)
    d.line(pts + [pts[0]], fill=INK, width=7, joint="curve")
    return im


def daging():
    """Daging ubi terbuka bekas gigitan di ujung kanan — batas kiri bergelombang (bekas gigi)."""
    im = layer(); d = ImageDraw.Draw(im)
    top_edge = bez((350, 292), (388, 306), (405, 332), 10)
    bot_edge = bez((405, 332), (392, 364), (350, 374), 10)
    scallop = []
    for i in range(13):  # dari bawah ke atas, bergelombang 3 gigi
        t = i / 12
        y = 374 + (292 - 374) * t
        x = 350 + math.sin(t * math.pi * 3) * 9 - t * 2
        scallop.append((x, y))
    pts = top_edge + bot_edge[1:] + scallop[1:]
    d.polygon(pts, fill=FLESH)
    d.line(pts + [pts[0]], fill=INK, width=6, joint="curve")
    # serat daging: garis pendek di dalam daging saja
    for (a, b) in (((366, 314), (392, 322)), ((364, 334), (394, 338)), ((368, 354), (390, 350))):
        d.line([a, b], fill=FLESH_D[:3] + (190,), width=4)
    d.ellipse([374, 320, 394, 332], fill=(255, 228, 170, 200))
    return im


def serat():
    """Tekstur kulit: coretan melengkung pendek searah badan + bintik — bukan garis kontur penuh."""
    im = layer(); d = ImageDraw.Draw(im)
    strokes = [
        bez((150, 330), (210, 318), (272, 326), 10),
        bez((190, 374), (250, 386), (318, 378), 10),
        bez((140, 356), (185, 366), (228, 362), 8),
        bez((296, 350), (330, 354), (356, 348), 8),
    ]
    for pts in strokes:
        d.line(pts, fill=(90, 40, 58, 110), width=4, joint="curve")
    for (x, y, r) in ((186, 314, 6), (240, 296, 5), (322, 310, 6), (258, 362, 6), (150, 346, 5)):
        d.ellipse([x - r, y - r, x + r, y + r], fill=TRIM[:3] + (190,))
    return im


def highlight():
    im = layer(); d = ImageDraw.Draw(im)
    hl = layer(); hd = ImageDraw.Draw(hl)
    hd.ellipse([164, 294, 208, 311], fill=(255, 242, 242, 205))
    hl = hl.rotate(12, resample=Image.BICUBIC, center=(186, 302))
    im.alpha_composite(hl)
    rim = bez((128, 322), (150, 280), (215, 272), 16) + bez((215, 272), (300, 266), (360, 292), 12)[1:]
    d.line(rim, fill=(255, 214, 205, 170), width=6, joint="curve")
    return im


def uap(alpha=255):
    im = layer(); d = ImageDraw.Draw(im)
    for cx in (183, 255, 327):
        pts = []
        for i in range(81):  # titik rapat supaya garis PIL mulus tanpa sambungan terlihat
            t = i / 80
            y = 248 - t * 132
            x = cx + math.sin(t * math.pi * 2.2 + cx) * 13
            pts.append((x, y))
        d.line(pts, fill=INK[:3] + (alpha,), width=16, joint="curve")
        d.line(pts, fill=(250, 250, 252, alpha), width=9, joint="curve")
        for (x, y) in (pts[0], pts[-1]):  # ujung membulat saja, bukan tiap sambungan
            d.ellipse([x - 8, y - 8, x + 8, y + 8], fill=INK[:3] + (alpha,))
            d.ellipse([x - 4.5, y - 4.5, x + 4.5, y + 4.5], fill=(250, 250, 252, alpha))
    return im


def tiup():
    """Garis angin meniup dari kanan ke ubi (dipakai saat kucing meniup ubi dingin-dinginnya)."""
    im = layer(); d = ImageDraw.Draw(im)
    for (y, x0, x1) in ((344, 414, 486), (376, 406, 492), (408, 418, 482)):
        pts = bez((x1, y - 6), ((x0 + x1) / 2, y + 7), (x0, y - 2), 12)
        d.line(pts, fill=INK, width=12, joint="curve")
        d.line(pts, fill=(168, 210, 240, 255), width=6, joint="curve")
    return im


def compose(layers):
    out = layer()
    for im in layers:
        out.alpha_composite(im)
    return out


def item(name, im, visible=True):
    return {"type": "layer", "name": name, "visible": visible, "image": im, "left": 0, "top": 0}


def main():
    L = {
        "kulit_bawah": kulit_bawah(),
        "kulit": kulit(),
        "daging": daging(),
        "serat": serat(),
        "highlight": highlight(),
        "uap": uap(),
        "uap_tipis": uap(200),
        "tiup": tiup(),
    }
    base = [L["kulit_bawah"], L["kulit"]]
    states = {
        # nama file (di assets/objekt/ubi), layer komposit urut bawah->atas, layer uap/daging visible di PSD
        "ubi":           (base + [L["serat"], L["highlight"]], False, False),
        "ubi_gigit":     (base + [L["daging"], L["serat"], L["highlight"], L["uap_tipis"]], True, True),
        "state_panas":   (base + [L["serat"], L["highlight"], L["uap"]], False, True),
        "state_dingin":  (base + [L["serat"], L["highlight"]], False, False),
        "state_digigit": (base + [L["daging"], L["serat"], L["highlight"], L["uap_tipis"]], True, True),
        "uap":           ([L["uap"]], False, True),
        "tiup":          ([L["tiup"]], False, False),
    }
    os.makedirs(OUT, exist_ok=True)
    for name, (comp_layers, daging_vis, uap_vis) in states.items():
        comp = compose(comp_layers)
        png = os.path.join(OUT, name + ".png")
        comp.save(png)
        items = [
            item("kulit_bawah", L["kulit_bawah"]),
            item("kulit", L["kulit"]),
            item("daging", L["daging"], daging_vis),
            item("serat", L["serat"]),
            item("highlight", L["highlight"]),
            item("uap", L["uap"] if uap_vis else L["uap_tipis"], uap_vis),
            item("tiup", L["tiup"], name == "tiup"),
        ]
        if name == "uap":
            items = [it for it in items if it["name"] == "uap"]
        if name == "tiup":
            items = [it for it in items if it["name"] == "tiup"]
        psd = os.path.join(OUT, name + ".psd")
        write_psd(psd, (W, H), items, comp)
        print("OK ->", png, "+", psd)


if __name__ == "__main__":
    main()

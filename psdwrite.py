"""PSD writer: RGB 8-bit, layer groups, raster layers, merged composite."""
import re, struct
import numpy as np
from PIL import Image

def _pascal(s, pad=4):
    b = s.encode("latin-1", "replace")[:255]
    d = bytes([len(b)]) + b
    return d + b"\0" * (-len(d) % pad)

_RUN = re.compile(rb"(.)\1{2,}", re.S)

def _pack(row):
    out = bytearray(); pos = 0
    def lit(a, b):
        for i in range(a, b, 128):
            c = row[i:min(i + 128, b)]
            out.append(len(c) - 1); out.extend(c)
    for m in _RUN.finditer(row):
        lit(pos, m.start()); n = m.end() - m.start(); v = row[m.start()]; p = m.start()
        while n >= 2:
            k = min(n, 128); out.append(257 - k); out.append(v); n -= k; p += k
        pos = p
    lit(pos, len(row))
    return bytes(out)

def _rle(ch):
    return [_pack(row.tobytes()) for row in ch]

def _chan(ch):
    rows = _rle(ch)
    return struct.pack(">H", 1) + b"".join(struct.pack(">H", len(r)) for r in rows) + b"".join(rows)

def _block(key, data):
    data += b"\0" * (len(data) % 2)
    return b"8BIM" + key + struct.pack(">I", len(data)) + data

def write_psd(path, size, items, composite):
    W, H = size
    recs = []  # bottom -> top
    gvis = True
    for it in items:
        t = it["type"]
        name = it["name"]; vis = it["visible"]; box = (0, 0, 0, 0)
        section = None; arr = None
        if t == "group_start":      # bottom divider marker
            gvis = vis; name = "</Layer group>"; section = 3
        elif t == "group_close":    # folder header sits on top
            section = 1 if it.get("open") else 2; gvis = True
        else:
            im = it["image"].convert("RGBA"); l, tp = it["left"], it["top"]
            box = (tp, l, tp + im.height, l + im.width); arr = np.array(im)

        chans = []
        for cid, idx in ((-1, 3), (0, 0), (1, 1), (2, 2)):
            data = _chan(arr[:, :, idx]) if arr is not None else struct.pack(">H", 0)
            chans.append((cid, data))
        extra = struct.pack(">II", 0, 0) + _pascal(name)
        uni = name.encode("utf-16-be")
        extra += _block(b"luni", struct.pack(">I", len(name)) + uni)
        blend = {"multiply": b"mul ", "screen": b"scrn"}.get(it.get("blend"), b"norm")
        if section is not None:
            blend = b"pass" if section != 3 else b"norm"
            sd = struct.pack(">I", section) + (b"8BIM" + blend if section != 3 else b"")
            extra += _block(b"lsct", sd)
        flags = (0 if vis else 2) | (0x18 if section is not None else 0x08)
        rec = struct.pack(">4iH", *box, len(chans))
        rec += b"".join(struct.pack(">hI", c, len(d)) for c, d in chans)
        rec += b"8BIM" + blend + struct.pack(">BBBBI", 255, 0, flags, 0, len(extra)) + extra
        recs.append((rec, b"".join(d for _, d in chans)))
    info = struct.pack(">h", -len(recs)) + b"".join(r for r, _ in recs) + b"".join(d for _, d in recs)
    info += b"\0" * (-len(info) % 4)
    lm = struct.pack(">I", len(info)) + info + struct.pack(">I", 0)
    a = np.array(composite.convert("RGBA"))
    planes = [_rle(a[:, :, i]) for i in range(4)]
    with open(path, "wb") as f:
        f.write(b"8BPS" + struct.pack(">H6xHIIHH", 1, 4, H, W, 8, 3))
        f.write(struct.pack(">II", 0, 0))
        f.write(struct.pack(">I", len(lm)) + lm)
        f.write(struct.pack(">H", 1))
        for p in planes:
            f.write(b"".join(struct.pack(">H", len(r)) for r in p))
        for p in planes:
            f.write(b"".join(p))

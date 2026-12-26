"""글자 사이를 여러 서체에서 같은 방법으로 잰다 (대문자 높이 700 기준). matplotlib 없이 돈다.
평균: 높이 0~700(양쪽 다 소문자 몸통이면 0~500)을 5단위 줄로 나눠 줄마다 틈을 재고 200 으로 막은 평균.
비: 그 서체의 기준쌍(소문자가 끼면 nn, 대문자·숫자끼리면 HH)으로 나눈 값. 최소: 두 윤곽 사이 최단 거리.
실행: PYTHONIOENCODING=utf-8 py spacing.py rc ex ...
"""
import sys, os
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import numpy as np
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
ROOT = Path(__file__).resolve().parents[3]
UF = Path.home() / "AppData/Local/Microsoft/Windows/Fonts"
SF = Path("C:/Windows/Fonts")
FU = ROOT / "out/font-update"
FONTS = {"Fn1.34": FU / "v1.34/fonts/FnGuideLogotype-Regular.otf", "Fn1.33": FU / "v1.33/fonts/FnGuideLogotype-Regular.otf",
         "AvenirDemi": UF / "AvenirNextLTPro-Demi.otf", "HelvMed": UF / "HelveticaNeue-Medium.otf", "RotisSemi": UF / "RotisSemiSansStd-Bold.otf",
         "CandaraB": SF / "Candarab.ttf", "InterMed": UF / "Inter_18pt-Medium.ttf",
         "CorbelB": SF / "corbelb.ttf", "ConstantiaB": SF / "constanb.ttf", "PalatinoB": SF / "palab.ttf", "SegoeSB": SF / "seguisb.ttf"}
FONTS = {k: v for k, v in FONTS.items() if v.exists()}

class Flat(BasePen):
    def __init__(s, gs): super().__init__(gs); s.polys = []
    def _moveTo(s, p): s.polys.append([p])
    def _lineTo(s, p): s.polys[-1].append(p)
    def _curveToOne(s, a, b, c):
        p = s.polys[-1][-1]
        for t in np.linspace(0, 1, 17)[1:]:
            u = 1 - t; s.polys[-1].append(tuple(u**3*p[i] + 3*u*u*t*a[i] + 3*u*t*t*b[i] + t**3*c[i] for i in (0, 1)))
    def _closePath(s): s.polys[-1].append(s.polys[-1][0])

class Font:
    def __init__(s, path):
        s.path = str(path); s.tt = TTFont(s.path); s.gs = s.tt.getGlyphSet(); s.order = s.tt.getGlyphOrder()
        s.hb = hb.Font(hb.Face(hb.Blob.from_file_path(s.path))); s.k = 1
        s.k = 700 / s.box("H")[3]
    def shape(s, text, **feat):
        b = hb.Buffer(); b.add_str(text); b.guess_segment_properties(); hb.shape(s.hb, b, {"kern": True, "liga": True, **feat})
        out, x = [], 0
        for i, p in zip(b.glyph_infos, b.glyph_positions):
            out.append((s.order[i.codepoint], x + p.x_offset, i.cluster)); x += p.x_advance
        return out, x
    def polys(s, g, dx=0):
        pen = Flat(s.gs); s.gs[g].draw(pen); return [(np.array(p) + [dx, 0]) * s.k for p in pen.polys if len(p) > 2]
    def box(s, ch):
        a = np.vstack(s.polys(s.shape(ch)[0][0][0])); return *a.min(0), *a.max(0)

def cross(polys, y):
    xs = []
    for p in polys:
        a, b = p[:-1], p[1:]
        m = ((a[:, 1] <= y) & (y < b[:, 1])) | ((b[:, 1] <= y) & (y < a[:, 1])); a, b = a[m], b[m]
        xs += list(a[:, 0] + (y - a[:, 1]) * (b[:, 0] - a[:, 0]) / (b[:, 1] - a[:, 1]))
    return sorted(xs)

def dense(polys):
    r = []
    for p in polys:
        for a, b in zip(p, p[1:]):
            n = max(1, int(np.hypot(*(b - a)) / 4)); r.append(a + (b - a) * np.arange(n)[:, None] / n)
    return np.vstack(r)

LOW = set("acemnopqrsuvwxyzg")
def measure(f, t):
    gl = f.shape(t)[0]; A, B = f.polys(gl[0][0], gl[0][1]), f.polys(gl[-1][0], gl[-1][1])
    gaps = []
    for y in range(2, 500 if t[0] in LOW and t[-1] in LOW else 700, 5):
        a, b = cross(A, y), cross(B, y); gaps.append(min(200, max(b[0] - a[-1], 0)) if a and b else 200)
    p, q = dense(A), dense(B)
    return np.mean(gaps), np.sqrt(((p[:, None] - q[None]) ** 2).sum(2)).min()

def run(name, pairs):
    f = Font(FONTS[name]); bn, bh = measure(f, "nn")[0], measure(f, "HH")[0]; r = {}
    for t in pairs:
        m, d = measure(f, t); r[t] = (m, m / (bn if any(c.islower() for c in t) else bh), d)
    return name, r

if __name__ == "__main__":
    pairs = sys.argv[1:]
    with ProcessPoolExecutor() as ex: res = list(ex.map(run, FONTS, [pairs] * len(FONTS)))
    print("쌍 | " + " | ".join(n for n, _ in res) + "   (평균/비/최소)")
    for t in pairs: print(t, "|", " | ".join(f"{r[t][0]:.0f}/{r[t][1]:.2f}/{r[t][2]:.0f}" for _, r in res))

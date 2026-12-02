"""안티그라비티 4차 크리틱 정밀 실측 스크립트
대상: out/font-update/v1.33/fonts/FnGuideLogotype-Regular.otf
실행: py docs/critique4/antigravity/measure_all.py
"""
import os, sys, math, hashlib, json
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.boundsPen import BoundsPen
import uharfbuzz as hb

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts" / "font_critique"))
import lib

V133_PATH = ROOT / "out/font-update/v1.33/fonts/FnGuideLogotype-Regular.otf"
SITE_PATH = ROOT / "out/brand-site/fonts/FnGuideLogotype-Regular.otf"

def sha256(p):
    return hashlib.sha256(Path(p).read_bytes()).hexdigest()[:16]

print("=== 0. 파일 일치 확인 ===")
print("v1.33:", sha256(V133_PATH), V133_PATH.stat().st_size)
if SITE_PATH.exists():
    print("site :", sha256(SITE_PATH), SITE_PATH.stat().st_size, "MATCH=" + str(sha256(V133_PATH) == sha256(SITE_PATH)))
else:
    print("site : NOT FOUND")

# 유틸: 윤곽 평탄화 및 주사선 측정
def get_polys(tt, gname, n=24):
    gs = tt.getGlyphSet()
    r = RecordingPen()
    gs[gname].draw(r)
    cs, cur = [], None
    for op, a in r.value:
        if op == "moveTo":
            cur = [("M", a[0])]
        elif op == "lineTo":
            cur.append(("L", a[0]))
        elif op == "curveTo":
            cur.append(("C", a))
        elif op == "qCurveTo":
            # 2차 곡선 처리 (TTF 비교 서체용)
            pts_q = list(a)
            p0 = cur[-1][1] if cur[-1][0] in ("M", "L") else cur[-1][1][-1]
            # 단순화: RecordingPen 대신 BasePen 변환 쓰는게 안전하므로 lib.F.rec 사용 권장
            cur.append(("Q", pts_q))
        elif op == "closePath":
            if cur: cs.append(cur)
            cur = None
    return cs

def get_polys_lib(fobj, gname, n=24):
    ops = fobj.rec(gname)
    polys, pts = [], []
    for op, a in ops:
        if op == "M":
            pts = [a[0]]
        elif op == "L":
            pts.append(a[0])
        elif op == "C":
            p0 = pts[-1]
            c1, c2, p3 = a
            for i in range(1, n + 1):
                t = i / n; mt = 1 - t
                pts.append((mt**3*p0[0]+3*mt*mt*t*c1[0]+3*mt*t*t*c2[0]+t**3*p3[0],
                            mt**3*p0[1]+3*mt*mt*t*c1[1]+3*mt*t*t*c2[1]+t**3*p3[1]))
        elif op == "Q":
            p0 = pts[-1]
            c1, p2 = a
            for i in range(1, n + 1):
                t = i / n; mt = 1 - t
                pts.append((mt*mt*p0[0]+2*mt*t*c1[0]+t*t*p2[0],
                            mt*mt*p0[1]+2*mt*t*c1[1]+t*t*p2[1]))
        elif op == "Z":
            if pts: polys.append(pts)
            pts = []
    return polys

def runs(polys, v, horiz=True):
    ev = []
    for P in polys:
        for i in range(len(P)):
            (x1, y1), (x2, y2) = P[i - 1], P[i]
            if not horiz: x1, y1, x2, y2 = y1, x1, y2, x2
            if (y1 > v) != (y2 > v):
                ev.append((x1 + (v - y1) * (x2 - x1) / (y2 - y1), 1 if y2 > y1 else -1))
    ev.sort()
    out, w, start = [], 0, None
    for x, d in ev:
        nw = w + d
        if w == 0 and nw != 0: start = x
        if w != 0 and nw == 0: out.append((start, x))
        w = nw
    return out

def bbox(polys):
    P = [p for poly in polys for p in poly]
    if not P: return None
    return (min(p[0] for p in P), min(p[1] for p in P), max(p[0] for p in P), max(p[1] for p in P))

f133 = lib.load("FnGuide v1.33")
flogo = lib.load("FnGuide (logo)")
tt133 = f133.tt
cmap133 = tt133.getBestCmap()
u2g = {chr(u): g for u, g in cmap133.items()}
hm133 = tt133["hmtx"]

print("\n=== 1. 숫자 0-9 높이·폭·tnum 폭 비교 ===")
for d in "0123456789":
    g = u2g[d]
    bb = bbox(get_polys_lib(f133, g))
    adv, lsb = hm133[g]
    rsb = adv - bb[2]
    tg = f"{g}.tnum" if f"{g}.tnum" in f133.order else None
    tadv = hm133[tg][0] if tg else None
    tbb = bbox(get_polys_lib(f133, tg)) if tg else None
    tlsb = round(tbb[0], 1) if tbb else None
    trsb = round(tadv - tbb[2], 1) if (tbb and tadv) else None
    print(f"  {d} ({g:6s}): y=[{bb[1]:5.1f}, {bb[3]:5.1f}] H={bb[3]-bb[1]:5.1f} | prop adv={adv:4d} inkW={bb[2]-bb[0]:5.1f} L={bb[0]:5.1f} R={rsb:5.1f} | tnum adv={tadv} L={tlsb} R={trsb}")

print("\n=== 2. 특수·보고서 기호 치수 (®, ™, ▲, ▼, %, ‰, ₩, (, ), [, ], …, °, &, $) ===")
syms = ["®", "™", "▲", "▼", "%", "‰", "₩", "(", ")", "[", "]", "{", "}", "…", "°", "&", "$", "+", "−", "±", ",", "."]
for s in syms:
    if s not in u2g:
        print(f"  {s}: NOT IN CMAP")
        continue
    g = u2g[s]
    bb = bbox(get_polys_lib(f133, g))
    adv, lsb = hm133[g]
    rsb = adv - bb[2]
    mid_y = (bb[1] + bb[3]) / 2
    print(f"  {s} ({g:14s}): y=[{bb[1]:6.1f}, {bb[3]:6.1f}] H={bb[3]-bb[1]:5.1f} midY={mid_y:5.1f} | adv={adv:4d} inkW={bb[2]-bb[0]:5.1f} L={bb[0]:5.1f} R={rsb:5.1f}")

print("\n=== 3. 대문자 N, M, H, E, F, L, T, Z, A, V, W, I, l 세로·가로획 굵기 ===")
for c in "NMHEFLTZAVWIBPRSG":
    g = u2g[c]
    P = get_polys_lib(f133, g)
    bb = bbox(P)
    adv = hm133[g][0]
    # 세로획 굵기: y=200, 350, 500
    r200 = [round(b-a, 1) for a, b in runs(P, 200, True)]
    r350 = [round(b-a, 1) for a, b in runs(P, 350, True)]
    r500 = [round(b-a, 1) for a, b in runs(P, 500, True)]
    # 가로획 굵기: 중앙 x
    mx = (bb[0] + bb[2]) / 2
    rv = [round(b-a, 1) for a, b in runs(P, mx, False)]
    print(f"  {c}: adv={adv:3d} inkW={bb[2]-bb[0]:5.1f} | H-runs y200={r200} y350={r350} y500={r500} | V-runs@midX={rv}")

print("\n=== 4. 소문자 핵심 가로획·세로획 굵기 (e, a, c, o, s, n, r, g, l, i, f, t) ===")
for c in "eacosnrglift":
    g = u2g[c]
    P = get_polys_lib(f133, g)
    bb = bbox(P)
    adv = hm133[g][0]
    r250 = [round(b-a, 1) for a, b in runs(P, 250, True)]
    mx = (bb[0] + bb[2]) / 2
    rv = [round(b-a, 1) for a, b in runs(P, mx, False)]
    print(f"  {c}: adv={adv:3d} y=[{bb[1]:5.1f},{bb[3]:5.1f}] | H-runs@250={r250} | V-runs@midX={rv}")

print("\n=== 5. 합자 10종 상세 점검 (바운딩박스·폭·윤곽 수·높이) ===")
ligs = ["fi", "fl", "fb", "fh", "fk", "ff", "ffi", "ffl", "ft", "fj"]
for lg in ligs:
    sh, adv = f133.shape(lg, {"kern": True, "liga": True})
    gnames = [x[0] for x in sh]
    if len(gnames) == 1:
        g = gnames[0]
        P = get_polys_lib(f133, g)
        bb = bbox(P)
        # 구성 글자 따로 조판(liga 끔)과 폭 비교
        sh_no, adv_no = f133.shape(lg, {"kern": True, "liga": False})
        print(f"  {lg:3s} -> {g:10s}: adv={adv:4d} (no-liga={adv_no:4d}, diff={adv-adv_no:+4d}) | y=[{bb[1]:5.1f}, {bb[3]:5.1f}] x=[{bb[0]:5.1f}, {bb[2]:5.1f}] contours={len(P)}")
    else:
        print(f"  {lg:3s} -> NOT LIGATED: {gnames}")

print("\n=== 6. 비교 서체 7종과 핵심 수치 정규화 비교 (대문자 H 높이=700 기준) ===")
compare_fonts = [
    "FnGuide v1.33",
    "Rotis Semi Sans Bold",
    "Candara Bold",
    "Avenir Next Demi",
    "Helvetica Neue Medium",
    "Inter Medium",
    "DIN Medium",
    "Futura Medium",
]
for fn in compare_fonts:
    try:
        fo = lib.load(fn)
    except Exception as e:
        print(f"  {fn}: LOAD FAIL {e}")
        continue
    cm = fo.tt.getBestCmap()
    u2 = {chr(u): g for u, g in cm.items()}
    hm = fo.tt["hmtx"]
    P_H = get_polys_lib(fo, u2["H"])
    bb_H = bbox(P_H)
    capH = bb_H[3] - bb_H[1]
    sc = 700.0 / capH
    # H stem & crossbar
    rH = [round((b-a)*sc, 1) for a, b in runs(P_H, bb_H[1] + capH*0.28, True)]
    vH = [round((b-a)*sc, 1) for a, b in runs(P_H, (bb_H[0]+bb_H[2])/2, False)]
    # E bottom bar (y near bottom)
    P_E = get_polys_lib(fo, u2["E"])
    bb_E = bbox(P_E)
    vE = [round((b-a)*sc, 1) for a, b in runs(P_E, bb_E[0] + (bb_E[2]-bb_E[0])*0.65, False)]
    # N stems at y = 30% of capH
    P_N = get_polys_lib(fo, u2["N"])
    bb_N = bbox(P_N)
    rN = [round((b-a)*sc, 1) for a, b in runs(P_N, bb_N[1] + capH*0.25, True)]
    # e crossbar & top/bot
    P_e = get_polys_lib(fo, u2["e"])
    bb_e = bbox(P_e)
    ve = [round((b-a)*sc, 1) for a, b in runs(P_e, (bb_e[0]+bb_e[2])/2, False)]
    # 0, 1 heights
    bb_0 = bbox(get_polys_lib(fo, u2["0"]))
    bb_1 = bbox(get_polys_lib(fo, u2["1"]))
    h0 = round((bb_0[3]-bb_0[1])*sc, 1)
    h1 = round((bb_1[3]-bb_1[1])*sc, 1)
    # ®, ™
    reg_s = "-"
    if "®" in u2:
        bb_r = bbox(get_polys_lib(fo, u2["®"]))
        if bb_r: reg_s = f"y=[{round(bb_r[1]*sc)},{round(bb_r[3]*sc)}] H={round((bb_r[3]-bb_r[1])*sc)}"
    tm_s = "-"
    if "™" in u2:
        bb_t = bbox(get_polys_lib(fo, u2["™"]))
        if bb_t: tm_s = f"y=[{round(bb_t[1]*sc)},{round(bb_t[3]*sc)}] H={round((bb_t[3]-bb_t[1])*sc)}"
    # ( )
    bb_lp = bbox(get_polys_lib(fo, u2["("]))
    lp_s = f"y=[{round(bb_lp[1]*sc)},{round(bb_lp[3]*sc)}] H={round((bb_lp[3]-bb_lp[1])*sc)}"
    # x-height (n)
    bb_n = bbox(get_polys_lib(fo, u2["n"]))
    xh = round((bb_n[3]-bb_n[1])*sc, 1)
    print(f"  {fn:22s}: xH={xh:5.1f} | H_st={rH} H_bar={vH} | E_bars={vE} | N@25%={rN} | e_bars={ve} | 0H={h0} 1H={h1} | ®:{reg_s} | ™:{tm_s} | (:{lp_s}")

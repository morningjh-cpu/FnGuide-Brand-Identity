"""안티그라비티 4차 크리틱 2차 검증 스크립트
- 합자 윤곽 정밀 조사 (f_i/f_f_i 미세 컨투어, f_f 뒤 충돌, b/h/k 단독 높이 vs 합자)
- 전체 대소문자 어센더/디센더/기둥/여백 전수 조사
- logo-font vs v1.33 로고 낱말 간격 비교
- 비교 서체 7종: …, ‰, tnum 1/4 여백, 대문자 제목 간격 편차
- 브랜드 컬러 흰 글자 명도 대비율
실행: py docs/critique4/antigravity/measure_verify.py
"""
import sys, math
from pathlib import Path
from fontTools.pens.recordingPen import RecordingPen

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts" / "font_critique"))
import lib

f133 = lib.load("FnGuide v1.33")
flogo = lib.load("FnGuide (logo)")
tt = f133.tt
hm = tt["hmtx"]
cmap = tt.getBestCmap()
u2g = {chr(u): g for u, g in cmap.items()}

def get_polys(fo, gname, n=24):
    ops = fo.rec(gname)
    polys, pts = [], []
    for op, a in ops:
        if op == "M": pts = [a[0]]
        elif op == "L": pts.append(a[0])
        elif op == "C":
            p0 = pts[-1]; c1, c2, p3 = a
            for i in range(1, n + 1):
                t = i / n; mt = 1 - t
                pts.append((mt**3*p0[0]+3*mt*mt*t*c1[0]+3*mt*t*t*c2[0]+t**3*p3[0],
                            mt**3*p0[1]+3*mt*mt*t*c1[1]+3*mt*t*t*c2[1]+t**3*p3[1]))
        elif op == "Q":
            p0 = pts[-1]; c1, p2 = a
            for i in range(1, n + 1):
                t = i / n; mt = 1 - t
                pts.append((mt*mt*p0[0]+2*mt*t*c1[0]+t*t*p2[0],
                            mt*mt*p0[1]+2*mt*t*c1[1]+t*t*p2[1]))
        elif op == "Z":
            if pts: polys.append(pts)
            pts = []
    return polys

def bbox(polys):
    P = [p for poly in polys for p in poly]
    return (min(p[0] for p in P), min(p[1] for p in P), max(p[0] for p in P), max(p[1] for p in P)) if P else None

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

def pair_min_dx(fo, g1, g2, dx_adv):
    P1 = get_polys(fo, g1, n=16)
    P2 = get_polys(fo, g2, n=16)
    bb1, bb2 = bbox(P1), bbox(P2)
    if not bb1 or not bb2: return None
    y_lo, y_hi = max(bb1[1], bb2[1]), min(bb1[3], bb2[3])
    mg = 9999.0
    if y_hi > y_lo:
        y = y_lo + 2
        while y < y_hi - 2:
            r1, r2 = runs(P1, y, True), runs(P2, y, True)
            if r1 and r2:
                g = (dx_adv + r2[0][0]) - r1[-1][1]
                if g < mg: mg = g
            y += 5
    return round(mg, 1) if mg < 9000 else None

print("=== 1. 단독 b, d, f, h, i, j, k, l, t 높이 vs 합자 높이 ===")
for ch in "bdfhijklt":
    bb = bbox(get_polys(f133, u2g[ch]))
    print(f"  {ch}: y=[{bb[1]:6.1f}, {bb[3]:6.1f}] adv={hm[u2g[ch]][0]}")

print("\n=== 2. 합자 f_f / f_k / f_t 뒤 후속 글자 간격 및 충돌 검사 ===")
for word in ["offer", "coffee", "office", "staff", "stuff", "afford", "effort", "offline", "kafka", "afghan", "often", "after", "soft", "gift", "lifted", "fifty", "fjord"]:
    sh, _ = f133.shape(word, {"kern": True, "liga": True})
    pairs = []
    for i in range(len(sh)-1):
        g1, x1, _ = sh[i]; g2, x2, _ = sh[i+1]
        dx = x2 - x1
        k = dx - hm[g1][0]
        mg = pair_min_dx(f133, g1, g2, dx)
        if g1.startswith("f_") or (mg is not None and mg < 25):
            pairs.append(f"{g1}-{g2}(k={k:+d},g={mg})")
    print(f"  {word:10s}: {[s[0] for s in sh]} -> {pairs}")

print("\n=== 3. f_i, f_f_i 의 미세 컨투어(contour 1 / 2) 실제 좌표 ===")
for gname in ["f_i", "f_f_i", "f_j", "f_l", "f_f"]:
    gs = tt.getGlyphSet()
    r = RecordingPen(); gs[gname].draw(r)
    cs, cur = [], []
    for op, a in r.value:
        if op == "moveTo": cur = [(op, a)]
        elif op == "closePath": cur.append((op, a)); cs.append(cur)
        else: cur.append((op, a))
    print(f"  {gname}: {len(cs)} contours")
    for idx, c in enumerate(cs):
        if len(c) <= 8:
            print(f"    small contour {idx} (len={len(c)}): {c}")

print("\n=== 4. logo-font vs v1.33 로고 낱말 쌍별 간격 비교 ===")
for w in ["FnGuide", "DataGuide", "WiseReport", "CompanyGuide", "CompanyWise", "QuantiWise"]:
    s0, _ = flogo.shape(w, {"kern": True, "liga": True})
    s1, _ = f133.shape(w, {"kern": True, "liga": True})
    out = []
    for i in range(len(s0)-1):
        g1, x1, _ = s0[i]; g2, x2, _ = s0[i+1]
        mg0 = pair_min_dx(flogo, g1, g2, x2-x1)
        g1b, x1b, _ = s1[i]; g2b, x2b, _ = s1[i+1]
        mg1 = pair_min_dx(f133, g1b, g2b, x2b-x1b)
        if abs((mg0 or 0) - (mg1 or 0)) > 8 or (mg1 and mg1 > 120):
            out.append(f"{g1}-{g2}: logo={mg0} -> v133={mg1}")
    print(f"  {w:14s}: " + " | ".join(out))

print("\n=== 5. 전체 소문자·대문자 여백(LSB/RSB) 및 폭 이상치 검사 ===")
print("  [대문자] char: adv, inkW, LSB, RSB, yMin, yMax")
for c in "ABCDEFGHIJKLMNOPQRSTUVWXYZ":
    g = u2g[c]; bb = bbox(get_polys(f133, g)); adv = hm[g][0]
    print(f"    {c}: adv={adv:4d} inkW={bb[2]-bb[0]:6.1f} L={bb[0]:5.1f} R={adv-bb[2]:5.1f} y=[{bb[1]:5.1f},{bb[3]:5.1f}]")
print("  [소문자] char: adv, inkW, LSB, RSB, yMin, yMax")
for c in "abcdefghijklmnopqrstuvwxyz":
    g = u2g[c]; bb = bbox(get_polys(f133, g)); adv = hm[g][0]
    print(f"    {c}: adv={adv:4d} inkW={bb[2]-bb[0]:6.1f} L={bb[0]:5.1f} R={adv-bb[2]:5.1f} y=[{bb[1]:5.1f},{bb[3]:5.1f}]")

print("\n=== 6. 비교 서체 7종: …, ‰, tnum(0,1,4) 여백 비교 (capH=700 정규화) ===")
for fn in ["FnGuide v1.33", "Rotis Semi Sans Bold", "Candara Bold", "Avenir Next Demi", "Helvetica Neue Medium", "Inter Medium", "DIN Medium", "Futura Medium"]:
    fo = lib.load(fn)
    cm = fo.tt.getBestCmap(); u2 = {chr(u): g for u, g in cm.items()}
    hmf = fo.tt["hmtx"]
    bbH = bbox(get_polys(fo, u2["H"])); sc = 700.0 / (bbH[3]-bbH[1])
    # ellipsis
    el_s = "-"
    if "…" in u2:
        Pe = get_polys(fo, u2["…"])
        cbe = sorted([bbox([p]) for p in Pe], key=lambda b: b[0])
        if len(cbe) == 3:
            w0 = (cbe[0][2]-cbe[0][0])*sc
            g0 = (cbe[1][0]-cbe[0][2])*sc
            el_s = f"dotW={w0:.0f} gap={g0:.0f} ratio={g0/w0:.2f}"
    # perthousand
    pm_s = "-"
    if "‰" in u2:
        g = u2["‰"]
        bbp = bbox(get_polys(fo, g))
        pm_s = f"adv={hmf[g][0]*sc:.0f} inkW={(bbp[2]-bbp[0])*sc:.0f}"
    # tnum 1 & 4
    tn_s = ""
    for d in ["0", "1", "4"]:
        sh, adv = fo.shape(d, {"kern": True, "tnum": True})
        bb_d = bbox(get_polys(fo, sh[0][0]))
        L = bb_d[0]*sc; R = (adv - bb_d[2])*sc; A = adv*sc
        tn_s += f" {d}:A={A:.0f}(L={L:.0f},R={R:.0f})"
    print(f"  {fn:22s} | …:{el_s:24s} | ‰:{pm_s:20s} | tnum:{tn_s}")

print("\n=== 7. 브랜드 컬러 배경 위 흰 글자(#FFFFFF) WCAG 명도 대비율 ===")
def rel_lum(hex_c):
    hex_c = hex_c.lstrip("#")
    r, g, b = [int(hex_c[i:i+2], 16)/255.0 for i in (0, 2, 4)]
    def f(c): return c/12.92 if c <= 0.03928 else ((c+0.055)/1.055)**2.4
    return 0.2126*f(r) + 0.7152*f(g) + 0.0722*f(b)

colors = [
    ("FnWine (CI)", "#94243A"),
    ("FnRed (B2B)", "#B9023D"),
    ("Index", "#45B792"),
    ("Fund", "#0C3178"),
    ("Contract", "#1C1C3A"),
    ("WiseReport", "#594FC8"),
    ("FnAPI", "#2457C5"),
]
for name, hx in colors:
    cr = (1.0 + 0.05) / (rel_lum(hx) + 0.05)
    print(f"  {name:14s} ({hx}): 대비율 {cr:.2f}:1 (AA 일반 4.5 / 큰글씨 3.0)")

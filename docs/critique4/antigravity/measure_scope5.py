"""3차 범위 밖 5묶음 + 보충 항목 정밀 실측
실행: py docs/critique4/antigravity/measure_scope5.py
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
gs = tt.getGlyphSet()
cmap = tt.getBestCmap()
u2g = {chr(u): g for u, g in cmap.items()}

def contours_raw(tt_f, g):
    r = RecordingPen(); tt_f.getGlyphSet()[g].draw(r)
    cs, cur = [], None
    for op, a in r.value:
        if op == "moveTo": cur = [("M", a[0])]
        elif op == "lineTo": cur.append(("L", a[0]))
        elif op == "curveTo": cur.append(("C", a))
        elif op == "closePath":
            if cur: cs.append(cur)
            cur = None
    return cs

def analyze_glyph_geometry(tt_f, g):
    cs = contours_raw(tt_f, g)
    kinks, short_lines, straight_in_curves = [], [], []
    for ci, c in enumerate(cs):
        segs = []
        p0 = c[0][1]
        for op, a in c[1:]:
            if op == "L":
                segs.append(("L", p0, p0, a, a)); p0 = a
            else:
                segs.append(("C", p0, a[0], a[1], a[2])); p0 = a[2]
        if p0 != c[0][1]:
            segs.append(("L", p0, p0, c[0][1], c[0][1]))
        segs = [s for s in segs if math.hypot(s[4][0]-s[1][0], s[4][1]-s[1][1]) > 1e-6]
        for i in range(len(segs)):
            a, b = segs[i-1], segs[i]
            # 길이
            la = math.hypot(a[4][0]-a[1][0], a[4][1]-a[1][1])
            if a[0] == "L" and la < 25:
                short_lines.append((ci, a[1], a[4], round(la, 1)))
            # 곡선-직선-곡선
            nxt = segs[(i+1)%len(segs)]
            if a[0] == "C" and b[0] == "L" and nxt[0] == "C":
                lb = math.hypot(b[4][0]-b[1][0], b[4][1]-b[1][1])
                straight_in_curves.append((ci, b[1], b[4], round(lb, 1)))
            # 접선 꺾임
            ain = next((p for p in (a[3], a[2], a[1]) if p != a[4]), None)
            bout = next((p for p in (b[2], b[3], b[4]) if p != b[1]), None)
            if ain and bout:
                d1 = math.atan2(a[4][1]-ain[1], a[4][0]-ain[0])
                d2 = math.atan2(bout[1]-b[1][1], bout[0]-b[1][0])
                ang = abs((math.degrees(d2 - d1) + 180) % 360 - 180)
                curvy = (a[0] == "C" or b[0] == "C")
                if curvy and 0.3 <= ang <= 25:
                    kinks.append((ci, b[1], round(ang, 2), f"{a[0]}->{b[0]}"))
    return kinks, short_lines, straight_in_curves

print("=== 1. G 아래 모서리 (v1.33 vs logo-font) ===")
for label, ttf in [("v1.33", tt), ("logo-font", flogo.tt)]:
    k, sl, sc = analyze_glyph_geometry(ttf, u2g["G"])
    print(f"  [{label}] short(<25)={sl} | straight_in_curves={sc} | kinks={k}")

print("\n=== 2. R X Z x z K l t 사선 끝 깎인 모서리 ===")
for ch in "RXZxzKlt":
    k, sl, sc = analyze_glyph_geometry(tt, u2g[ch])
    print(f"  {ch}: short(<25)={sl} | kinks={k}")

print("\n=== 3. 5 의 짧은 사선 ===")
k, sl, sc = analyze_glyph_geometry(tt, u2g["5"])
print(f"  5: short(<25)={sl} | straight_in_curves={sc} | kinks={k}")
for ci, c in enumerate(contours_raw(tt, u2g["5"])):
    p0 = c[0][1]
    for op, a in c[1:]:
        p1 = a if op == "L" else a[2]
        if op == "L":
            dx, dy = p1[0]-p0[0], p1[1]-p0[1]
            L = math.hypot(dx, dy)
            ang = math.degrees(math.atan2(dy, dx))
            if abs(dx) > 0.5 and abs(dy) > 0.5:
                print(f"    5 diag line: {p0} -> {p1} len={L:.1f} ang={ang:.1f}deg")
        p0 = p1

print("\n=== 4. & 몸통 직선 조각 ===")
k, sl, sc = analyze_glyph_geometry(tt, u2g["&"])
print(f"  &: short(<25)={sl} | straight_in_curves={sc} | kinks={k}")

print("\n=== 5. 숫자·괄호·@·~ 작은 꺾임 ===")
for ch in "0123456789()[]{}@~":
    k, sl, sc = analyze_glyph_geometry(tt, u2g[ch])
    if k or sl or sc:
        print(f"  {ch}: kinks={k} | short(<25)={sl} | str_in_c={sc}")

print("\n=== 6. 보충: f/q 뒤 비합자 쌍 & 대문자 제목 비교(Avenir Next Demi) ===")
hm = tt["hmtx"]
def get_polys(fo, gname, n=16):
    ops = fo.rec(gname); polys, pts = [], []
    for op, a in ops:
        if op == "M": pts = [a[0]]
        elif op == "L": pts.append(a[0])
        elif op == "C":
            p0 = pts[-1]; c1, c2, p3 = a
            for i in range(1, n+1):
                t = i/n; mt = 1-t
                pts.append((mt**3*p0[0]+3*mt*mt*t*c1[0]+3*mt*t*t*c2[0]+t**3*p3[0],
                            mt**3*p0[1]+3*mt*mt*t*c1[1]+3*mt*t*t*c2[1]+t**3*p3[1]))
        elif op == "Q":
            p0 = pts[-1]; c1, p2 = a
            for i in range(1, n+1):
                t = i/n; mt = 1-t
                pts.append((mt*mt*p0[0]+2*mt*t*c1[0]+t*t*p2[0],
                            mt*mt*p0[1]+2*mt*t*c1[1]+t*t*p2[1]))
        elif op == "Z":
            if pts: polys.append(pts)
            pts = []
    return polys

def runs(polys, v):
    ev = []
    for P in polys:
        for i in range(len(P)):
            (x1,y1),(x2,y2) = P[i-1], P[i]
            if (y1>v)!=(y2>v): ev.append((x1+(v-y1)*(x2-x1)/(y2-y1), 1 if y2>y1 else -1))
    ev.sort(); out, w, st = [], 0, None
    for x,d in ev:
        nw = w+d
        if w==0 and nw!=0: st = x
        if w!=0 and nw==0: out.append((st,x))
        w = nw
    return out

def pair_gap(fo, text):
    sh, _ = fo.shape(text, {"kern": True, "liga": True})
    res = []
    for i in range(len(sh)-1):
        g1, x1, _ = sh[i]; g2, x2, _ = sh[i+1]
        if g1 == "space" or g2 == "space": continue
        P1, P2 = get_polys(fo, g1), get_polys(fo, g2)
        ys1 = [p[1] for P in P1 for p in P]; ys2 = [p[1] for P in P2 for p in P]
        lo, hi = max(min(ys1), min(ys2)), min(max(ys1), max(ys2))
        mg = 9999.0
        y = lo + 5
        while y < hi - 5:
            r1, r2 = runs(P1, y), runs(P2, y)
            if r1 and r2:
                g = (x2 - x1 + r2[0][0]) - r1[-1][1]
                if g < mg: mg = g
            y += 10
        res.append(f"{g1}-{g2}:{mg:.1f}")
    return res

for w in ["fa", "fe", "fo", "fu", "fr", "fy", "qu", "qa", "qe", "qi", "qf", "qy"]:
    print(f"  {w}: {pair_gap(f133, w)}")

print("\n=== 7. 대문자 제목 간격 비교: FnGuide v1.33 vs Avenir Next Demi (capH=700 정규화) ===")
fav = lib.load("Avenir Next Demi")
bbH_av = [p[1] for P in get_polys(fav, fav.tt.getBestCmap()[ord("H")]) for p in P]
sc_av = 700.0 / (max(bbH_av) - min(bbH_av))
for w in ["LATTE", "TAVERN", "AVENUE", "REPORT", "PLATFORM", "ETF"]:
    g133 = pair_gap(f133, w)
    # normalize av
    sh, _ = fav.shape(w, {"kern": True, "liga": True})
    gav = []
    for i in range(len(sh)-1):
        g1, x1, _ = sh[i]; g2, x2, _ = sh[i+1]
        P1, P2 = get_polys(fav, g1), get_polys(fav, g2)
        ys1 = [p[1] for P in P1 for p in P]; ys2 = [p[1] for P in P2 for p in P]
        lo, hi = max(min(ys1), min(ys2)), min(max(ys1), max(ys2))
        mg = 9999.0; y = lo + 5
        while y < hi - 5:
            r1, r2 = runs(P1, y), runs(P2, y)
            if r1 and r2:
                g = (x2 - x1 + r2[0][0]) - r1[-1][1]
                if g < mg: mg = g
            y += 10
        gav.append(f"{g1}-{g2}:{mg*sc_av:.1f}")
    print(f"  {w:10s} | FnGuide: {g133}")
    print(f"  {'':10s} | Avenir : {gav}")

"""안티그라비티 4차 크리틱 심층 실측 스크립트
1) GSUB tnum 실제 매핑 및 표 정렬 검증
2) 합자 10종 윤곽·RSB·l 꼬리·j 점·ff 갈고리 정밀 분석
3) 로고 19종 및 대표 제목의 인접 쌍 잉크 최소 거리 & 커닝값
4) 원본 로고 22자 vs 확장 글자 조형 비교
5) 기호(…, ‰, ®, ▲/▼, 괄호, r) 상세 치수
실행: py docs/critique4/antigravity/measure_deep.py
"""
import sys, math
from pathlib import Path
import uharfbuzz as hb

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

print("=== 1. tnum 실제 글리프 및 표 정렬 측정 ===")
for ch in "0123456789+−±,.%▲▼":
    sh_p, adv_p = f133.shape(ch, {"kern": True, "tnum": False})
    sh_t, adv_t = f133.shape(ch, {"kern": True, "tnum": True})
    gp, gt = sh_p[0][0], sh_t[0][0]
    bbt = bbox(get_polys(f133, gt))
    lt = round(bbt[0], 1); rt = round(adv_t - bbt[2], 1); ink = round(bbt[2] - bbt[0], 1)
    print(f"  {ch}: prop={gp:12s}(adv={adv_p:4d}) -> tnum={gt:14s}(adv={adv_t:4d}, inkW={ink:5.1f}, L={lt:5.1f}, R={rt:5.1f})")

print("\n=== 2. 표 문구 전체 폭 비교 (tnum 켬 vs 끔) ===")
rows = ["71,500", "189,000", "214,000", "1,110,111", "▲1,200", "▼4,500", "▲500", "▼2,800", "+1.71%", "−2.33%", "+0.23%", "−0.99%"]
for r in rows:
    _, wp = f133.shape(r, {"kern": True, "tnum": False})
    _, wt = f133.shape(r, {"kern": True, "tnum": True})
    print(f"  {r:10s}: propW={wp:5d} | tnumW={wt:5d}")

print("\n=== 3. 합자 10종 상세 (RSB, 컨투어별 bbox) ===")
for lg in ["fi", "fl", "fb", "fh", "fk", "ff", "ffi", "ffl", "ft", "fj"]:
    sh, adv = f133.shape(lg, {"kern": True, "liga": True})
    g = sh[0][0]
    P = get_polys(f133, g)
    bb = bbox(P)
    rsb = adv - bb[2]
    cbbs = [tuple(round(v, 1) for v in bbox([p])) for p in P]
    print(f"  {lg:3s} ({g:7s}): adv={adv:4d} x=[{bb[0]:.1f},{bb[2]:.1f}] y=[{bb[1]:.1f},{bb[3]:.1f}] L={bb[0]:.1f} R={rsb:.1f}")
    for idx, cb in enumerate(cbbs):
        print(f"      contour {idx}: x=[{cb[0]}, {cb[2]}] y=[{cb[1]}, {cb[3]}]")

print("\n=== 4. 로고 19종 + 대표 제목 쌍별 최소 수평 잉크 거리 & 커닝 ===")
def pair_min_dx(fo, g1, g2, dx_adv):
    """두 글리프 사이 같은 y 높이에서의 최소 수평 잉크 거리 (y 10단위 스캔)"""
    P1 = get_polys(fo, g1, n=16)
    P2 = get_polys(fo, g2, n=16)
    bb1, bb2 = bbox(P1), bbox(P2)
    if not bb1 or not bb2: return None, None
    y_lo = max(bb1[1], bb2[1])
    y_hi = min(bb1[3], bb2[3])
    min_gap = 9999.0
    min_y = None
    if y_hi > y_lo:
        y = y_lo + 2
        while y < y_hi - 2:
            r1 = runs(P1, y, True)
            r2 = runs(P2, y, True)
            if r1 and r2:
                gap = (dx_adv + r2[0][0]) - r1[-1][1]
                if gap < min_gap:
                    min_gap = gap; min_y = y
            y += 10
    bbox_gap = (dx_adv + bb2[0]) - bb1[2]
    return (round(min_gap, 1) if min_gap < 9000 else None), round(bbox_gap, 1)

def analyze_string(fo, text):
    sh, total = fo.shape(text, {"kern": True, "liga": True})
    hm_f = fo.tt["hmtx"]
    out = []
    for i in range(len(sh) - 1):
        g1, x1, _ = sh[i]
        g2, x2, _ = sh[i+1]
        if g1 == "space" or g2 == "space": continue
        dx = x2 - x1
        base_adv = hm_f[g1][0]
        kern = dx - base_adv
        mg, bg = pair_min_dx(fo, g1, g2, dx)
        out.append((f"{g1}-{g2}", kern, mg, bg))
    return out

strings = [
    "FnGuide.com", "DataGuide", "QuantiWise", "FnIndex", "WiseIndex", "CryptoGuide",
    "FundGuide", "PFGuide", "FnAIMS", "FnSpectrum", "FnARES",
    "CompanyGuide", "CompanyWise", "CompanyGlobal", "ETF Global", "Market Monitor",
    "FnSpace", "WiseReport", "FnAPI",
    "FINANCIAL DATA PLATFORM", "ANNUAL REPORT 2026", "WAVY LATTE TAVERN AVENUE",
    "AVAWAY", "To Ty Wa", "KOSPI", "▲1,200", "▼4,500", "▲500"
]
for s in strings:
    res = analyze_string(f133, s)
    parts = [f"{p}(k={k:+d},g={mg})" for p, k, mg, bg in res]
    print(f"  {s:24s}: " + " | ".join(parts))

print("\n=== 5. 기호 세부 점검 (…, ‰, ®, ▲/▼, r, l vs I vs 1) ===")
# ellipsis 점 간격
P_el = get_polys(f133, u2g["…"])
cb_el = sorted([bbox([p]) for p in P_el], key=lambda b: b[0])
el_gaps = [round(cb_el[i+1][0] - cb_el[i][2], 1) for i in range(len(cb_el)-1)]
print(f"  … (ellipsis) contours={len(cb_el)} widths={[round(b[2]-b[0],1) for b in cb_el]} gaps={el_gaps} (vs period adv={hm['period'][0]}, inkW=157, gap between two periods={hm['period'][0]-157})")

# perthousand
P_pm = get_polys(f133, u2g["‰"])
cb_pm = [tuple(round(v,1) for v in bbox([p])) for p in P_pm]
print(f"  ‰ (perthousand) contours={len(cb_pm)} bboxes={cb_pm}")

# registered
P_rg = get_polys(f133, u2g["®"])
cb_rg = [tuple(round(v,1) for v in bbox([p])) for p in P_rg]
print(f"  ® (registered) contours={len(cb_rg)} bboxes={cb_rg}")

# I vs l vs 1
for ch in ["I", "l", "1"]:
    g = u2g[ch]
    P = get_polys(f133, g)
    bb = bbox(P)
    r300 = [round(b-a,1) for a,b in runs(P, 300, True)]
    print(f"  {ch}: adv={hm[g][0]} x=[{bb[0]:.1f},{bb[2]:.1f}] y=[{bb[1]:.1f},{bb[3]:.1f}] stem@300={r300}")

print("\n=== 6. 원본 로고 22자 (logo-font vs v1.33) & 확장 글자 비교 ===")
logo22 = "AaDdFGlice mnopQRst uWxy".replace(" ", "")
for ch in logo22:
    g = u2g[ch]
    b0 = bbox(get_polys(flogo, g))
    b1 = bbox(get_polys(f133, g))
    a0 = flogo.tt["hmtx"][g][0]
    a1 = hm[g][0]
    if abs(b0[3]-b1[3]) > 2 or abs(b0[1]-b1[1]) > 2 or abs((b0[2]-b0[0])-(b1[2]-b1[0])) > 5 or abs(a0-a1) > 10:
        print(f"  {ch}: logo adv={a0} w={b0[2]-b0[0]:.1f} y=[{b0[1]:.0f},{b0[3]:.0f}] -> v1.33 adv={a1} w={b1[2]-b1[0]:.1f} y=[{b1[1]:.0f},{b1[3]:.0f}]")

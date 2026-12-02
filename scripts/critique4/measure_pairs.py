"""4차 크리틱 종합용: 두 AI 측정이 엇갈린 쌍 간격을 같은 방법으로 다시 잰다.
대문자 높이를 700 으로 맞추고, 높이 0~700 을 5단위 줄로 나눠 줄마다 앞 글자 오른쪽 끝 ~ 뒤 글자 왼쪽 끝 거리.
- both: 두 글자 모두 잉크가 있는 줄만의 중앙값/최솟값
- opt : 한쪽이 비면 400 으로 막은 평균(눈에 보이는 빈 면적 근사)
실행: PYTHONIOENCODING=utf-8 py scripts/critique4/measure_pairs.py iW yW nH ...
"""
import sys, statistics as st
sys.path.insert(0, __file__.replace("\\", "/").rsplit("/", 2)[0] + "/font_critique")
from lib import F, FONTS

def edges(path, y):
    xs = []
    for poly in path.to_polygons(closed_only=False):
        for (x1, y1), (x2, y2) in zip(poly, poly[1:]):
            if (y1 <= y < y2) or (y2 <= y < y1):
                xs.append(x1 + (y - y1) * (x2 - x1) / (y2 - y1))
    return (min(xs), max(xs)) if xs else None

def pair(f, text, cap):
    glyphs, _ = f.shape(text)
    s = 700 / cap
    # 글자별 위치를 따로 만든다
    from matplotlib.path import Path
    out = []
    for g, gx, gy in glyphs:
        V, C = [], []
        for op, pts in f.rec(g):
            V += [((gx + px) * s, (gy + py) * s) for px, py in pts] or [(0, 0)]
            C += {"M": [1], "L": [2], "C": [4] * 3, "Q": [3] * 2, "Z": [79]}[op]
        out.append(Path(V, C))
    a, b = out[0], out[-1]
    both, opt = [], []
    for y in range(2, 700, 5):
        ea, eb = edges(a, y), edges(b, y)
        if ea and eb:
            d = eb[0] - ea[1]; both.append(d); opt.append(min(d, 400))
        else:
            opt.append(400)
    return (min(both) if both else None, st.median(both) if both else None, sum(opt) / len(opt))

if __name__ == "__main__":
    pairs = sys.argv[1:] or ["nH", "iW", "yW", "nW", "iV", "aG", "dG", "yG", "nG", "PI", "Ty", "To", "ES", "RE", "CI", "HH"]
    import os
    if os.environ.get("V134"): FONTS["FnGuide v1.34"] = FONTS["FnGuide v1.33"].replace("v1.33", "v1.34")
    for name in (["FnGuide v1.34"] if os.environ.get("V134") else []) + ["FnGuide v1.33", "Avenir Next Demi", "Helvetica Neue Medium", "Inter Medium", "Rotis Semi Sans Bold", "DIN Medium"]:
        f = F(FONTS[name])
        from fontTools.pens.boundsPen import BoundsPen
        bp = BoundsPen(f.gs); f.gs[f.tt.getBestCmap()[ord("H")]].draw(bp); cap = bp.bounds[3]
        base = pair(f, "nH", cap)[2]
        row = []
        for t in pairs:
            mn, md, op = pair(f, t, cap)
            row.append(f"{t} 최소{mn:.0f}/중앙{md:.0f}/평균{op:.0f}({op/base:.2f})" if md is not None else f"{t} -")
        print(f"[{name}]\n  " + "\n  ".join(row))

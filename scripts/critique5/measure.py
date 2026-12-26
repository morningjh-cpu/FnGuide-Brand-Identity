"""5차 종합용 다시 재기 (진행 담당). matplotlib 없이 fontTools + uharfbuzz 로 잰다. 대문자 높이 700 기준.
최소 = 두 윤곽의 가로 틈 최솟값, 평균 = 높이 0~700 을 5단위로 나눠 잰 틈의 평균(빈 줄·400 초과는 400; 4차 measure_pairs 와 같은 정의).
실행: py -B scripts/critique5/measure.py
"""
from pathlib import Path
import uharfbuzz as hb
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[2]
V = ROOT / "out/font-update/v1.34/fonts/FnGuideLogotype-Regular.otf"
WIN = Path("C:/Windows/Fonts")
FONTS = {"v1.34": V, "Candara B": WIN / "Candarab.ttf", "Segoe SB": WIN / "seguisb.ttf", "Georgia B": WIN / "georgiab.ttf",
         "Constantia B": WIN / "constanb.ttf", "Palatino B": WIN / "palab.ttf", "Arial": WIN / "arial.ttf"}
PAIRS = ["nH", "HH", "FO", "FC", "FQ", "FG", "dG", "aG", "yG", "nG", "ty", "fty", "tu", "qu", "ru", "rv", "XI", "XK", "XE", "YI", "YE", "VI", "VE", "WI", "WE", "on", "RE"]


class Font:
    def __init__(s, p):
        s.tt = TTFont(p); s.gs = s.tt.getGlyphSet(); s.order = s.tt.getGlyphOrder()
        s.hb = hb.Font(hb.Face(hb.Blob.from_file_path(str(p)))); s.c = {}
        s.k = 700 / max(y for seg in s.segs(s.tt.getBestCmap()[72]) for _, y in seg)

    def segs(s, g):
        if g in s.c: return s.c[g]
        pen = DecomposingRecordingPen(s.gs); s.gs[g].draw(pen); out = []; cur = start = None
        def bez(p):
            n = 24; last = p[0]
            for i in range(1, n + 1):
                q = list(p); t = i / n
                while len(q) > 1: q = [(a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t) for a, b in zip(q, q[1:])]
                out.append((last, q[0])); last = q[0]
        for op, a in pen.value:
            if op == "moveTo": cur = start = a[0]
            elif op == "lineTo": out.append((cur, a[0])); cur = a[0]
            elif op == "curveTo": bez([cur, *a]); cur = a[-1]
            elif op == "qCurveTo":
                p = list(a)
                if p[-1] is None:
                    p = p[:-1]; cur = start = ((p[-1][0]+p[0][0])/2, (p[-1][1]+p[0][1])/2); p.append(cur)
                for i, c in enumerate(p[:-1]):
                    e = p[-1] if i == len(p)-2 else ((c[0]+p[i+1][0])/2, (c[1]+p[i+1][1])/2)
                    bez([cur, c, e]); cur = e
            elif cur != start: out.append((cur, start)); cur = start
        s.c[g] = out
        return out

    def rows(s, g, dx, y):
        return sorted(dx + a[0] + (y-a[1])*(b[0]-a[0])/(b[1]-a[1]) for a, b in s.segs(g) if (a[1] <= y < b[1]) or (b[1] <= y < a[1]))

    def pair(s, text):
        b = hb.Buffer(); b.add_str(text); b.guess_segment_properties(); hb.shape(s.hb, b, {"kern": True, "liga": True})
        x, gl = 0, []
        for i, p in zip(b.glyph_infos, b.glyph_positions): gl.append((s.order[i.codepoint], x + p.x_offset)); x += p.x_advance
        (g1, x1), (g2, x2) = gl[-2:]; mn, tot, n = 9999, 0, 0
        for h in range(-250, 800, 5):
            l, r = s.rows(g1, x1, (h+.5)/s.k), s.rows(g2, x2, (h+.5)/s.k)
            d = (r[0]-l[-1])*s.k if l and r else None
            if d is not None: mn = min(mn, d)
            if 0 <= h < 700: tot += min(d, 400) if d is not None else 400; n += 1
        return mn, tot/n


if __name__ == "__main__":
    F = {k: Font(p) for k, p in FONTS.items() if p.exists()}
    base = {k: f.pair("nH")[1] for k, f in F.items()}
    print("쌍   " + " | ".join(F), "  (최소/평균/평균÷nH)")
    for p in PAIRS:
        print(f"{p:4}", " | ".join("{:.0f}/{:.0f}/{:.2f}".format(*(m := f.pair(p)), m[1]/base[k]) for k, f in F.items()))
    print("기둥 폭 (높이 300):", {k: {c: round((lambda r: (r[1]-r[0])*f.k)(f.rows(f.tt.getBestCmap()[ord(c)], 0, 300.5/f.k))) for c in "1IH0"} for k, f in F.items()})
    pen = DecomposingRecordingPen(F["v1.34"].gs); F["v1.34"].gs["X"].draw(pen)
    pts = [a[-1] for _, a in pen.value if a]; print("X 바닥 근처 점(그린 순서):", [p for p in pts if p[1] < 20])

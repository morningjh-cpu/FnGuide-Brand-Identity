"""윤곽의 어긋남: 이어지는 선의 꺾임(2~20도)과 거의 수평·수직인데 살짝 기운 직선(길이 40 이상, 1~4단위). 실행: PYTHONIOENCODING=utf-8 py outline.py"""
import math, collections
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import RecordingPen
from spacing import FONTS
tt = TTFont(FONTS["Fn1.34"]); gs = tt.getGlyphSet()
for g in tt.getGlyphOrder():
    p = RecordingPen(); gs[g].draw(p); segs = []; cs = []
    for op, a in p.value:
        if op == "moveTo": cur = a[0]; st = cur; segs = []
        elif op == "lineTo":
            if a[0] != cur: segs.append((cur, a[0], a[0], cur, "L"))
            cur = a[0]
        elif op == "curveTo": segs.append((cur, a[0], a[2], a[1], "C")); cur = a[2]
        elif op == "closePath":
            if cur != st: segs.append((cur, st, st, cur, "L"))
            cs.append(segs)
    k, tl = [], []
    for s in cs:
        for u, v in zip(s, s[1:] + s[:1]):
            a = math.atan2(u[2][1] - u[3][1], u[2][0] - u[3][0]); b = math.atan2(v[1][1] - v[0][1], v[1][0] - v[0][0])
            d = abs((math.degrees(b - a) + 180) % 360 - 180)
            if 2 < d < 20: k.append((*map(round, u[2]), round(d, 1)))
        for u in s:
            if u[4] == "L":
                dx, dy = abs(u[2][0] - u[0][0]), abs(u[2][1] - u[0][1])
                if max(dx, dy) > 40 and .9 < min(dx, dy) < 4.1: tl.append((tuple(map(round, u[0])), tuple(map(round, u[2]))))
    if k or tl: print(g, "꺾임", k, "기움", tl)

"""낱말 사이 빈칸에서 앞뒤 잉크 사이 거리(대문자 높이 700 기준). 실행: PYTHONIOENCODING=utf-8 py spaces.py"""
from spacing import Font, FONTS, dense
T = ["n n", "H H", "p 1", "0 F", "H 1", "I 2", "I 1", "f 2", "T 2", "e 2", "s o", "l D", "A P", "L D", "L R", "L 2"]
for n, p in FONTS.items():
    f = Font(p); r = []
    for t in T:
        gl = f.shape(t)[0]; a, b = dense(f.polys(gl[0][0], gl[0][1])), dense(f.polys(gl[-1][0], gl[-1][1]))
        r.append(f"{t}={b[:,0].min() - a[:,0].max():.0f}")
    print(n, " · ".join(r))

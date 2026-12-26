"""기둥 굵기·글자 높이를 비교 서체와 함께 적는다 (대문자 높이 700 기준). 실행: PYTHONIOENCODING=utf-8 py stems.py"""
from spacing import Font, FONTS, cross
for n, p in FONTS.items():
    f = Font(p); g = lambda c: f.polys(f.shape(c)[0][0][0])
    def w(c, y):
        x = cross(g(c), y); return [round(b - a) for a, b in zip(x[::2], x[1::2])]
    print(n, " ".join(f"{c}{w(c, y)}" for c, y in [("H", 500), ("I", 300), ("l", 300), ("n", 200), ("1", 300), ("O", 350), ("o", 250), ("0", 330), ("4", 60), ("7", 200), ("%", 500), ("N", 350)]),
          "| 높이", " ".join(f"{c}{f.box(c)[3]:.0f}" for c in "xIl10247"))

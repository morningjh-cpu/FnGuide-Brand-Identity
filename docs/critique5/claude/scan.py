"""S-26: 소문자+대문자, 대문자+소문자, 대문자끼리 전체 쌍에서 튀는 곳(최소 거리 20 미만, 평균 상·하위). 실행: PYTHONIOENCODING=utf-8 py scan.py"""
import string
from concurrent.futures import ProcessPoolExecutor
from spacing import Font, FONTS, measure
U, L = string.ascii_uppercase, string.ascii_lowercase
def job(ts):
    f = Font(FONTS["Fn1.34"]); return [(t, *measure(f, t)) for t in ts]
if __name__ == "__main__":
    sets = {"소문자+대문자": [a + b for a in L for b in U], "대문자+소문자": [a + b for a in U for b in L], "대문자끼리": [a + b for a in U for b in U],
            "소문자끼리": [a + b for a in L for b in L], "숫자": [a + b for a in "0123456789" for b in "0123456789"]}
    with ProcessPoolExecutor() as ex:
        for k, ts in sets.items():
            r = [x for c in ex.map(job, [ts[i::8] for i in range(8)]) for x in c]; f = lambda s: " ".join(f"{t}:{m:.0f}/{d:.0f}" for t, m, d in s)
            print(k, len(r), "| 최소<20:", f(sorted([x for x in r if x[2] < 20], key=lambda x: x[2])[:30]), "| 평균 하위:", f(sorted(r, key=lambda x: x[1])[:10]), "| 평균 상위:", f(sorted(r, key=lambda x: -x[1])[:8]))

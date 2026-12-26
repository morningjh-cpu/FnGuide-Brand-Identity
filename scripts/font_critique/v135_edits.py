"""v1.35 = v1.34 + 5차 디자인 크리틱 반영 T-01~T-04 (plan/phase-2/16, 근거 docs/critique5/30-종합.md·34-숫자1-종합.md)
build_v13.py --v135 가 v1.34 윤곽(CS)을 다 만든 뒤 apply() 를 부르고, KERN 을 간격 규칙에 넣는다.
"""
STEM = 139 - 129          # T-04 숫자 1 기둥에서 줄일 양
BASE = 369                # 받침 너비: 기둥만 줄인 410 의 90% (사용자 선택)


def _map(cs, fn):
    return [[(o, tuple(fn(x, y) for x, y in pts)) for o, pts in c] for c in cs]


def _xs(cs, test=lambda y: True):
    return [x for c in cs for _, pts in c for x, y in pts if test(y)]


def apply(CS, glyphs, changed, cmap):
    # T-04 숫자 1: 기둥 168~307 → 168~297, 받침은 기둥 양쪽을 같은 비율로 줄임. 좌우 여백 27 유지
    L, R = 168, 307; r = R - STEM
    k = (BASE - (r - L)) / (420 - STEM - (r - L))
    def one(x, y):
        if x > 300: x -= STEM
        if y < 138:
            if x < L: x = L - (L - x) * k
            elif x > r: x = r + (x - r) * k
        return x, y
    cs = _map(CS["one"], one); dx = 27 - min(_xs(cs))
    CS["one"] = _map(cs, lambda x, y: (round(x + dx), round(y)))
    glyphs["one"] = (glyphs["one"][0], max(_xs(CS["one"])) + 27)

    # T-04 고정폭 1: 폭 600·받침 70~530 은 그대로, 기둥만 양쪽에서 5씩 줄임(가운데 유지)
    L2, R2, B0, B1, h = 231, 370, 70, 530, STEM / 2
    def tf(x, y):
        if y < 138 and x < L2: return round(x + h * (x - B0) / (L2 - B0)), y
        if y < 138 and x > R2: return round(x - h * (B1 - x) / (B1 - R2)), y
        return round(x - h if x >= R2 else x + h), y
    CS["one.tf"] = _map(CS["one.tf"], tf)

    # T-03 X: 바닥의 1 단위 어긋난 점 정리(모양은 그대로)
    n = sum(len(c) for c in CS["X"])
    CS["X"] = [[(o, tuple((x, 0 if y == 1 else y) for x, y in pts)) for o, pts in c if pts != ((539, 1),)] for c in CS["X"]]
    assert sum(len(c) for c in CS["X"]) == n - 1, "X 의 (539,1) 을 못 찾음"
    E = {"one", "one.tf", "X"}
    changed |= E
    return E


KERN = {
    ("t", "y"): 15, ("f_t", "y"): 15, ("r", "v"): 15, ("q", "u"): 40,      # T-01 붙어 보이는 소문자 쌍
    ("X", "I"): -35, ("X", "K"): -35, ("Y", "I"): -25, ("Y", "K"): -25,    # T-02 E·H 앞과 같게
}

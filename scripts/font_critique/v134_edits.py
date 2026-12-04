"""v1.34 = v1.33 + 4차 디자인 크리틱 반영 (plan/phase-2/13, 근거 docs/critique4/30-종합.md)
build_v13.py --v134 가 v1.33 윤곽(CS)을 다 만든 뒤 apply() 를 부르고, KERN 을 간격 규칙 끝에 넣는다.
윤곽 형식: 글자마다 [윤곽, ...], 윤곽 = [("moveTo", (점,)), ("lineTo", (점,)), ("curveTo", (점,점,점)), ...]
"""
import math
import pathops
from fontTools.pens.recordingPen import RecordingPen

# ---------------------------------------------------------------- 도구
def to_path(cs):
    p = pathops.Path(); pen = p.getPen()
    for c in cs:
        for o, pts in c: getattr(pen, o)(*pts)
        pen.closePath()
    return p

def from_rec(ops):
    cs, cur = [], []
    for o, pts in ops:
        if o == "moveTo": cur = [(o, tuple(pts))]
        elif o in ("closePath", "endPath"):
            if cur: cs.append(cur)
            cur = []
        else: cur.append((o, tuple(pts)))
    if cur: cs.append(cur)
    return cs

def union(cs):
    p = to_path(cs); p.simplify(fix_winding=True)
    r = RecordingPen(); p.draw(r)
    return [[(o, tuple((round(x), round(y)) for x, y in pts)) for o, pts in c] for c in from_rec(r.value)]

def has_overlap(cs):
    """겹친 윤곽이 있으면 True. 구멍(반대 방향) 은 넓이가 빼지므로, 방향 넣은 넓이 합이 합친 넓이와 다르면 겹침"""
    if len(cs) < 2: return False
    signed = sum(to_path([c]).area * (1 if to_path([c]).clockwise else -1) for c in cs)
    p = to_path(cs); p.simplify(fix_winding=True)
    return abs(abs(signed) - abs(p.area)) > 1

def mapc(cs, fn):
    return [[(o, tuple(fn(x, y) for x, y in pts)) for o, pts in c] for c in cs]

def bbox(cs):
    pts = [p for c in cs for o, ps in c for p in ps]
    return min(p[0] for p in pts), min(p[1] for p in pts), max(p[0] for p in pts), max(p[1] for p in pts)

def rect(x0, y0, x1, y1):
    return [[("moveTo", ((x0, y0),)), ("lineTo", ((x1, y0),)), ("lineTo", ((x1, y1),)), ("lineTo", ((x0, y1),))]]

def boolop(a, b, op):
    r = RecordingPen(); pathops.op(to_path(a), to_path(b), op, fix_winding=True).draw(r)
    return from_rec(r.value)

# ---------------------------------------------------------------- 곡선 맞추기 (S-11 &·X·z)
def _bez(p, t):
    mt = 1 - t
    return tuple(mt**3 * p[0][i] + 3 * mt * mt * t * p[1][i] + 3 * mt * t * t * p[2][i] + t**3 * p[3][i] for i in (0, 1))

def _fit(pts, err):
    """점 줄을 3차 곡선 하나(안 되면 둘로 나눠 여러 개)로. 끝 방향은 양 끝 선분 방향(Schneider 방식 간단판)"""
    n = len(pts)
    if n == 2: return [(pts[0], pts[0], pts[1], pts[1])]
    d = [0.0]
    for i in range(1, n): d.append(d[-1] + math.dist(pts[i - 1], pts[i]))
    u = [x / d[-1] for x in d]
    def unit(a, b):
        l = math.dist(a, b) or 1; return ((b[0] - a[0]) / l, (b[1] - a[1]) / l)
    t1, t2 = unit(pts[0], pts[1]), unit(pts[-1], pts[-2])
    # 최소제곱으로 두 손잡이 길이
    C = [[0, 0], [0, 0]]; X = [0, 0]
    for i, t in enumerate(u):
        mt = 1 - t; b1, b2 = 3 * mt * mt * t, 3 * mt * t * t
        A1, A2 = (t1[0] * b1, t1[1] * b1), (t2[0] * b2, t2[1] * b2)
        C[0][0] += A1[0] * A1[0] + A1[1] * A1[1]; C[0][1] += A1[0] * A2[0] + A1[1] * A2[1]; C[1][1] += A2[0] * A2[0] + A2[1] * A2[1]
        base = _bez((pts[0], pts[0], pts[-1], pts[-1]), t)
        tmp = (pts[i][0] - base[0], pts[i][1] - base[1])
        X[0] += A1[0] * tmp[0] + A1[1] * tmp[1]; X[1] += A2[0] * tmp[0] + A2[1] * tmp[1]
    C[1][0] = C[0][1]
    det = C[0][0] * C[1][1] - C[0][1] * C[1][0]
    seg = math.dist(pts[0], pts[-1])
    if abs(det) > 1e-9:
        a1 = (X[0] * C[1][1] - C[0][1] * X[1]) / det; a2 = (C[0][0] * X[1] - X[0] * C[1][0]) / det
    else: a1 = a2 = seg / 3
    if a1 <= 1e-6 or a2 <= 1e-6: a1 = a2 = seg / 3
    bz = (pts[0], (pts[0][0] + t1[0] * a1, pts[0][1] + t1[1] * a1), (pts[-1][0] + t2[0] * a2, pts[-1][1] + t2[1] * a2), pts[-1])
    # 오차: 각 점에서 곡선까지 가장 가까운 거리(곡선을 촘촘히 나눠 근사)
    samp = [_bez(bz, k / 200) for k in range(201)]
    worst, wi = 0, 0
    for i, q in enumerate(pts):
        e = min(math.dist(q, s) for s in samp)
        if e > worst: worst, wi = e, i
    if worst <= err or n <= 3: return [bz]
    wi = min(max(wi, 1), n - 2)
    return _fit(pts[:wi + 1], err) + _fit(pts[wi:], err)

def smooth_contour(c, err=0.7, long_line=60, corner=28):
    """직선만 이어진 짧은 조각 줄을 곡선으로. 긴 직선·뾰족한 꼭짓점·원래 곡선은 그대로"""
    pts = [c[0][1][0]]; ops = []
    for o, ps in c[1:]:
        ops.append((o, ps)); pts.append(ps[-1])
    if pts[-1] != pts[0]:
        ops.append(("lineTo", (pts[0],))); pts.append(pts[0])
    n = len(ops)
    def ang(i):   # 점 i(ops[i-1] 끝 = ops[i] 시작)에서 꺾인 각도
        a, b, c_ = pts[i - 1], pts[i], pts[i + 1] if i + 1 < len(pts) else pts[1]
        v1 = (b[0] - a[0], b[1] - a[1]); v2 = (c_[0] - b[0], c_[1] - b[1])
        l = (math.hypot(*v1) * math.hypot(*v2)) or 1
        return math.degrees(math.acos(max(-1, min(1, (v1[0] * v2[0] + v1[1] * v2[1]) / l))))
    short = [o == "lineTo" and math.dist(pts[i], pts[i + 1]) < long_line for i, (o, ps) in enumerate(ops)]
    out, i = [], 0
    while i < n:
        if not short[i]:
            out.append(ops[i]); i += 1; continue
        j = i
        while j + 1 < n and short[j + 1] and ang(j + 1) < corner: j += 1
        run = pts[i:j + 2]
        if j - i + 1 >= 3:
            for bz in _fit(run, err):
                out.append(("curveTo", tuple((round(x), round(y)) for x, y in bz[1:])))
        else:
            out += ops[i:j + 1]
        i = j + 1
    return [c[0]] + out

# ---------------------------------------------------------------- SVG 가져오기 (S-11)
import os, re
SVG_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "data", "glyph-svg")

def from_svg(path, old_b):
    """SVG 경로 → 윤곽. 높이를 old_b 높이에 맞추고 왼쪽 아래를 old_b 의 (xMin, yMin) 에 둔다(SVG 는 y 가 아래로)"""
    from fontTools.svgLib.path import parse_path
    from fontTools.pens.boundsPen import BoundsPen
    d = re.search(r' d="([^"]+)"', open(path, encoding="utf-8").read()).group(1)
    r = RecordingPen(); parse_path(d, r)
    bp = BoundsPen(None); parse_path(d, bp); x0, y0, x1, y1 = bp.bounds
    s = (old_b[3] - old_b[1]) / (y1 - y0)
    cs = from_rec(r.value)
    return [[(o, tuple((round(old_b[0] + (x - x0) * s), round(old_b[3] - (y - y0) * s)) for x, y in pts)) for o, pts in c] for c in cs]

# ---------------------------------------------------------------- ® 다시 만들기 (S-14)
REG_D = 470          # ® 지름(v1.33 560, ™ 높이 317). 선택지 그림 docs/critique4/img/S-14-선택지.png 에서 A(사용자 선택)
REG_RING = 62        # 원 테 굵기 — ™ 가는 획 57·굵은 획 75 사이

def _fatten(cs, d):
    """윤곽을 바깥으로 d 만큼 부풀림(구멍 윤곽이면 구멍이 d 만큼 작아짐)"""
    if d <= 0: return cs
    p = to_path(cs); p.simplify(fix_winding=True)
    st = to_path(cs); st.stroke(2 * d, pathops.LineCap.BUTT_CAP, pathops.LineJoin.ROUND_JOIN, 4); st.convertConicsToQuads()
    p = pathops.op(p, st, pathops.PathOp.UNION, fix_winding=True)
    r = RecordingPen(); p.draw(r); return from_rec(r.value)

def registered(cs, D=REG_D, ring=REG_RING, r_fat=0.35, top=710):
    """v1.33 ® 를 지름 D 로 줄이고, 원 테만 ring 굵기로 부풀림. 안의 R 은 조금만(r_fat × 원 테 부풀림) 부풀려 속공간을 지킴"""
    b = bbox(cs); s = D / (b[3] - b[1]); cx = (b[0] + b[2]) / 2
    small = mapc(cs, lambda x, y: (cx + (x - cx) * s, top - (top - y) * s))
    big2 = sorted(small, key=lambda c: -abs(to_path([c]).area))
    ring_cs = sorted(small, key=lambda c: -(bbox([c])[2] - bbox([c])[0]))[:2]       # 가장 넓은 둘 = 원 테 바깥·안
    r_cs = [c for c in small if c not in ring_cs]
    d = (ring - 50 * s) / 2                                    # v1.33 원 테 50
    out = _fatten(ring_cs, d) + _fatten(r_cs, d * r_fat)
    out = [[(o, tuple((round(x), round(y)) for x, y in pts)) for o, pts in c] for c in out]
    nb = bbox(out); dy = top - nb[3]
    return mapc(out, lambda x, y: (x, y + dy))

# ---------------------------------------------------------------- 고칠 것
OVERLAP_CHECK = True   # S-01·S-02: 겹친 윤곽이 있는 글자는 모두 합친다(모양 그대로)

def apply(CS, glyphs, changed, cmap):
    """CS 를 고친다. 고친 글자 이름을 돌려준다. changed 에 넣어 build 의 방향 맞추기가 합친 뒤 기준으로 하게 한다."""
    E = set()
    G = lambda ch: cmap[ord(ch)]
    def adv(g, d=None):
        if d is not None: glyphs[g] = (glyphs[g][0], glyphs[g][1] + d)
        return glyphs[g][1]

    # S-03 f_i·f_f_i 안 5×56 남은 조각 지우기
    for g in ("f_i", "f_f_i"):
        before = len(CS[g])
        CS[g] = [c for c in CS[g] if not (lambda b: b[2] - b[0] == 5 and b[3] - b[1] == 56)(bbox([c]))]
        assert len(CS[g]) == before - 1, g; E.add(g)

    # S-04 fl·ffl 속 l 에 단독 l 꼬리 붙이기 (기둥 y 300 아래를 단독 l 의 아래로 바꿈)
    L = CS[G("l")]                      # 단독 l: 기둥 82~202, 꼬리 오른쪽 끝 296
    for g, stem_l in (("f_l", 429), ("f_f_l", 761)):
        dx = stem_l - 82
        top = boolop(CS[g], rect(-100, 300, 2000, 900), pathops.PathOp.INTERSECTION)
        low = boolop(CS[g], rect(-100, -100, stem_l - 1, 300), pathops.PathOp.INTERSECTION)   # 기둥 왼쪽(f 아래) 부분
        tail = boolop(mapc(L, lambda x, y: (x + dx, y)), rect(stem_l - 1, -100, 2000, 310), pathops.PathOp.INTERSECTION)
        CS[g] = union(top + low + tail)
        b = bbox(CS[g]); adv(g, (b[2] + 32) - adv(g))          # 오른쪽 여백은 단독 l 과 같은 32
        E.add(g)

    # S-09 고정폭 1: 받침 양 끝만 늘림(기둥 231~370 은 그대로, 받침 곡선을 바깥쪽으로 비례해 늘림)
    g = "one.tf"; K = 1.14
    def widen(x, y):
        if y > 75: return (x, y)
        if x < 231: return (round(231 - (231 - x) * K), y)
        if x > 370: return (round(370 + (x - 370) * K), y)
        return (x, y)
    CS[g] = mapc(CS[g], widen); E.add(g)

    # S-10 ‰: % 와 같은 원 그대로(모양을 바꾸면 % 와 다른 글꼴처럼 보임 — 사용자 의견). 아래 두 원 사이만 31 → 55
    g = G("‰"); cs = CS[g]
    right = [c for c in cs if bbox([c])[0] >= 880]            # 맨 오른쪽 원(바깥+안 2개)
    assert len(right) == 2, [bbox([c]) for c in cs]
    CS[g] = [c for c in cs if c not in right] + mapc(right, lambda x, y: (x + 24, y))
    adv(g, 24); E.add(g)

    # S-14 ®: 크기를 줄이되 획 굵기는 ™ 에 맞춤(줄이기만 하면 획이 가늘어져 ™ 보다 약해 보임 — 사용자 의견)
    g = G("®"); CS[g] = registered(CS[g], REG_D); b = bbox(CS[g])
    CS[g] = mapc(CS[g], lambda x, y: (x - b[0] + 40, y)); adv(g, (b[2] - b[0] + 80) - adv(g)); E.add(g)

    # S-15 …: 점 사이 = v1.33 간격과 점 폭 0.9 배의 중간 (사용자 의견: 기존안·변경안 중간값)
    g = G("…"); dots = sorted(CS[g], key=lambda c: bbox([c])[0]); assert len(dots) == 3
    dw = bbox([dots[0]])[2] - bbox([dots[0]])[0]; x0 = bbox([dots[0]])[0]
    old_gap = bbox([dots[1]])[0] - bbox([dots[0]])[2]; gap = round((old_gap + dw * 0.9) / 2)
    print(f"  … 점 폭 {dw} · 간격 v1.33 {old_gap} → {gap} (0.9배안 {round(dw * 0.9)})")
    new = []
    for i, c in enumerate(dots):
        dxi = x0 + i * (dw + gap) - bbox([c])[0]; new += mapc([c], lambda x, y, d=dxi: (x + d, y))
    old_r = adv(g) - bbox(CS[g])[2]; CS[g] = new; adv(g, bbox(new)[2] + old_r - adv(g)); E.add(g)

    # S-17 ▲▼ 를 숫자 가운데 높이로 +23
    for ch in "▲▼":
        g = G(ch); CS[g] = mapc(CS[g], lambda x, y: (x, y + 23)); E.add(g)

    # S-18 * : 키우면 주변 글자보다 무거워 보여(사용자 의견) 크기는 그대로, 겹친 막대만 합침(아래 겹침 합치기)

    # S-11 & · X · z: 사용자가 준 SVG(svg/&.svg·X.svg·z.svg, 2026-12-03)로 바꿈
    #   높이를 v1.33 글자 높이에 맞춰 같은 배율로 줄이고, 왼쪽 여백·오른쪽 여백은 v1.33 그대로(z 는 폭이 7 좁아 글자 폭도 7 줄어듦)
    #   (처음에는 smooth_contour 로 직선을 곡선으로 맞췄지만 사용자 SVG 로 대체)
    for ch in "&Xz":
        g = G(ch); old_b = bbox(CS[g]); rsb = adv(g) - old_b[2]
        CS[g] = from_svg(SVG_DIR + f"/{ch}.svg", old_b); nb = bbox(CS[g])
        adv(g, (nb[2] + rsb) - adv(g)); E.add(g)

    # S-16 f_f·f_k 오른쪽 여백을 +10 으로
    for g in ("f_f", "f_k"):
        adv(g, (bbox(CS[g])[2] + 10) - adv(g)); E.add(g)

    # s 윗부분 물결 고침(2026-12-04 사용자 발견, 버전은 v1.34 그대로). v1.33 에서 윗선을 502→512 로 올리며
    # 손잡이를 높이에 맞추지 않아 윗선(바깥)·안쪽 곡선이 휘는 방향이 중간에 바뀌었다 → 한쪽으로만 휘게 손잡이만 옮김
    g = G("s")
    new = []
    for c in CS[g]:
        cc = []
        for o, pts in c:
            if o == "curveTo" and pts[2] == (224, 512) and pts[0] == (312, 491): pts = ((310, 500), pts[1], pts[2])
            if o == "curveTo" and pts[2] == (347, 394) and pts[0] == (266, 452): pts = ((254, 452), (283, 436), pts[2])
            cc.append((o, pts))
        new.append(cc)
    assert new != CS[g], "s 고칠 곳을 못 찾음"
    CS[g] = new; E.add(g)

    # S-01·S-02 겹친 윤곽 합치기 — 맨 끝에(위에서 새로 생긴 겹침 포함)
    if OVERLAP_CHECK:
        for g in list(CS):
            if CS[g] and has_overlap(CS[g]):
                CS[g] = union(CS[g]); E.add(g)
    changed |= E
    return E

# ---------------------------------------------------------------- 글자 쌍 간격 (개별 쌍 — 묶음 규칙보다 먼저 적용)
# 값은 scripts/critique4/measure_pairs.py 로 비교 서체와 맞춰 보고 눈으로 정함(어림값)
KERN = {
    ("F", "G"): 10,             # S-06 −70 → (평균 간격 0.89 → 1.13, 비교 서체 1.29~1.60 보다는 조금 조임)
    ("E", "S"): -15,            # S-07 −45 → v1.33(−45)과 첫 v1.34(+15)의 가운데(사용자 의견)
    ("e", "period"): 15,        # S-08 마침표 앞뒤 고르게
    ("period", "c"): -30,
    ("P", "I"): -80,            # S-13 −65 →
    ("degree", "C"): -45,       # S-19
}
for a in ("i", "l", "d", "f_i", "f_f_i", "f_l", "f_f_l"):     # S-12 소문자 기둥 뒤 W·V
    KERN[(a, "W")] = -25; KERN[(a, "V")] = -45
for a in ("f", "f_f"):                                      # S-16 f 뒤 a·e
    KERN[(a, "a")] = -90; KERN[(a, "e")] = -90
for d in ("zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"):   # S-20 ₩ 뒤 숫자
    KERN[("uni20A9", d)] = -70 if d == "one" else -40

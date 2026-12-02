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

    # S-09 고정폭 1: 받침을 좌우 20 씩 넓힘(칸 600 그대로)
    g = "one.tf"; b = bbox(CS[g])
    CS[g] = mapc(CS[g], lambda x, y: (x - 20 if x < 300 else x + 20, y) if y <= 136 else (x, y)); E.add(g)

    # S-10 ‰: 동그라미 0.82 배, 아래 두 원 사이 60, 폭 줄임
    g = G("‰"); cs = CS[g]
    parts = []   # (윤곽, 넓이) — 원은 바깥+안 짝
    rings, other = [], []
    for c in cs:
        bx = bbox([c]); w, h = bx[2] - bx[0], bx[3] - bx[1]
        (rings if abs(w - h) < 0.35 * max(w, h) and h < 420 else other).append(c)
    groups = {}
    for c in rings:
        bx = bbox([c]); key = (round((bx[0] + bx[2]) / 2 / 60), round((bx[1] + bx[3]) / 2 / 60))
        groups.setdefault(key, []).append(c)
    gl = sorted(groups.values(), key=lambda cs_: (bbox(cs_)[1], bbox(cs_)[0]))   # 아래 원 2개 먼저(왼→오), 그다음 위 원
    S = 0.82; newcs = list(other)
    low = sorted([g_ for g_ in gl if bbox(g_)[3] < 400], key=lambda g_: bbox(g_)[0])
    up = [g_ for g_ in gl if bbox(g_)[3] >= 400]
    def scale(cs_, cx, cy, nx):
        return mapc(cs_, lambda x, y: (round(nx + (x - cx) * S), round(cy + (y - cy) * S)))
    for g_ in up:
        b_ = bbox(g_); cx, cy = (b_[0] + b_[2]) / 2, (b_[1] + b_[3]) / 2; newcs += scale(g_, cx, cy, cx)
    b0 = bbox(low[0]); cx0, cy0 = (b0[0] + b0[2]) / 2, (b0[1] + b0[3]) / 2
    newcs += scale(low[0], cx0, cy0, cx0)
    w = (b0[2] - b0[0]) * S
    b1 = bbox(low[1]); cx1, cy1 = (b1[0] + b1[2]) / 2, (b1[1] + b1[3]) / 2
    newcs += scale(low[1], cx1, cy1, cx0 + w + 60)
    CS[g] = newcs; b = bbox(newcs); adv(g, (b[2] + 30) - adv(g)); E.add(g)

    # S-14 ®: ™ 와 짝 — 높이 560 → 380, 윗끝 710, 가로 가운데 유지
    g = G("®"); b = bbox(CS[g]); s = 380 / (b[3] - b[1]); cx = (b[0] + b[2]) / 2
    CS[g] = mapc(CS[g], lambda x, y: (round(cx + (x - cx) * s), round(710 - (710 - y) * s)))
    nb = bbox(CS[g]); lsb_ = 40
    CS[g] = mapc(CS[g], lambda x, y: (x - nb[0] + lsb_, y)); adv(g, (nb[2] - nb[0] + 2 * lsb_) - adv(g)); E.add(g)

    # S-15 …: 점 사이를 점 폭의 0.9 배로
    g = G("…"); dots = sorted(CS[g], key=lambda c: bbox([c])[0]); assert len(dots) == 3
    dw = bbox([dots[0]])[2] - bbox([dots[0]])[0]; gap = round(dw * 0.9); x0 = bbox([dots[0]])[0]
    new = []
    for i, c in enumerate(dots):
        dxi = x0 + i * (dw + gap) - bbox([c])[0]; new += mapc([c], lambda x, y, d=dxi: (x + d, y))
    old_r = adv(g) - bbox(CS[g])[2]; CS[g] = new; adv(g, bbox(new)[2] + old_r - adv(g)); E.add(g)

    # S-17 ▲▼ 를 숫자 가운데 높이로 +23
    for ch in "▲▼":
        g = G(ch); CS[g] = mapc(CS[g], lambda x, y: (x, y + 23)); E.add(g)

    # S-18 * : 1.15 배(가운데 기준)
    g = G("*"); b = bbox(CS[g]); cx, cy = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
    CS[g] = mapc(CS[g], lambda x, y: (round(cx + (x - cx) * 1.15), round(cy + (y - cy) * 1.15))); E.add(g)

    # S-11 & · X · z: 직선 조각을 곡선으로
    for ch in "&Xz":
        g = G(ch); CS[g] = [smooth_contour(c) for c in CS[g]]; E.add(g)

    # S-16 f_f·f_k 오른쪽 여백을 +10 으로
    for g in ("f_f", "f_k"):
        adv(g, (bbox(CS[g])[2] + 10) - adv(g)); E.add(g)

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
    ("E", "S"): 15,             # S-07 −45 → (0.91 → 1.09)
    ("e", "period"): 15,        # S-08 마침표 앞뒤 고르게
    ("period", "c"): -30,
    ("P", "I"): -80,            # S-13 −65 →
    ("degree", "C"): -45,       # S-19
    ("f", "asterisk"): 30,      # S-18 로 * 를 키워 f 갈고리에 닿음 → 띄움
    ("f_f", "asterisk"): 30,
}
for a in ("i", "l", "d", "f_i", "f_f_i", "f_l", "f_f_l"):     # S-12 소문자 기둥 뒤 W·V
    KERN[(a, "W")] = -25; KERN[(a, "V")] = -45
for a in ("f", "f_f"):                                      # S-16 f 뒤 a·e
    KERN[(a, "a")] = -90; KERN[(a, "e")] = -90
for d in ("zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"):   # S-20 ₩ 뒤 숫자
    KERN[("uni20A9", d)] = -70 if d == "one" else -40

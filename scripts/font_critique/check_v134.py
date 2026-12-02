"""v1.34 확인: ① 바뀐 글자(예상 목록과 비교)·모양 차이 ② 글자 쌍 간격 바뀐 곳 ③ 모든 글자 쌍 닿음 ④ 겹친 윤곽 남은 글자 ⑤ & X z 곡선 정리 전후 차이
실행: py scripts/font_critique/check_v134.py → out/font-update/v1.34/check.json
"""
import json, itertools
import pathops
from fontTools.ttLib import TTFont
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.recordingPen import RecordingPen
import lib, v134_edits as ED

A = lib.F(lib.ROOT + "out/font-update/v1.33/fonts/FnGuideLogotype-Regular.otf")
B = lib.F(lib.ROOT + "out/font-update/v1.34/fonts/FnGuideLogotype-Regular.otf")
OUT = lib.ROOT + "out/font-update/v1.34/check.json"
# 모양이 바뀌어야 하는 글자(겹침 합치기만 한 글자는 모양 그대로라 여기 없음)
EXPECT = {"f_l", "f_f_l", "one.tf", "perthousand", "registered", "ellipsis", "uni25B2", "uni25BC", "asterisk", "ampersand", "X", "z"}
SAME_SHAPE = {"E", "H", "L", "N", "T", "f_b", "f_f", "f_f_i", "f_h", "f_i", "f_k"}   # 겹침만 합침(모양 그대로)

def gpath(f, g, dx=0):
    p = pathops.Path(); f.gs[g].draw(TransformPen(p.getPen(), (1, 0, 0, 1, dx, 0)))
    return pathops.simplify(p)
def area(p): return abs(p.area) if len(list(p.contours)) else 0

xor = {}
for g in A.order:
    x = area(pathops.op(gpath(A, g), gpath(B, g), pathops.PathOp.XOR))
    if x > 0.5: xor[g] = round(x)
width = {g: (A.tt["hmtx"][g][0], B.tt["hmtx"][g][0]) for g in A.order if A.tt["hmtx"][g][0] != B.tt["hmtx"][g][0]}
changed = set(xor)
cm = B.tt.getBestCmap(); chars = [chr(u) for u in sorted(cm) if u > 32]
def kern(f, a, b):
    gl, w = f.shape(a + b, {"kern": True, "liga": False}); hm = f.tt["hmtx"]; c = f.tt.getBestCmap()
    return w - hm[c[ord(a)]][0] - hm[c[ord(b)]][0]
kdiff = {a + b: (kern(A, a, b), kern(B, a, b)) for a, b in itertools.product(chars, chars) if kern(A, a, b) != kern(B, a, b)}
touch, n, P = [], 0, {}
for a, b in itertools.product(chars, chars):
    gl, _ = B.shape(a + b, {"kern": True, "liga": False}); (ga, xa, _), (gb, xb, _) = gl
    if ga not in P: P[ga] = gpath(B, ga)
    pb = gpath(B, gb, xb - xa)
    if not len(list(P[ga].contours)) or not len(list(pb.contours)): continue
    n += 1
    if area(pathops.op(P[ga], pb, pathops.PathOp.INTERSECTION)) > 0.5: touch.append(a + b)
overlap = []
for g in B.order:
    r = RecordingPen(); B.gs[g].draw(r)
    if ED.has_overlap(ED.from_rec(r.value)): overlap.append(g)
seg = {}
for g in ("ampersand", "X", "z"):
    for f, k in ((A, "v1.33"), (B, "v1.34")):
        r = RecordingPen(); f.gs[g].draw(r)
        seg.setdefault(g, {})[k] = {"직선": sum(o == "lineTo" for o, _ in r.value), "곡선": sum(o == "curveTo" for o, _ in r.value)}
t = TTFont(lib.ROOT + "out/font-update/v1.34/fonts/FnGuideLogotype-Regular.otf")
res = dict(shape_changed=xor, unexpected_changed=sorted(changed - EXPECT), expected_unchanged=sorted(EXPECT - changed),
           same_shape_but_changed=sorted(changed & SAME_SHAPE), width_changed=width, kern_changed_count=len(kdiff),
           kern_changed=kdiff, pairs_checked=n, touching=touch, overlap_left=overlap, segments=seg,
           version=str(t["name"].getName(5, 3, 1, 0x409)), glyphs=len(t.getGlyphOrder()))
json.dump(res, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for k, v in res.items():
    if k != "kern_changed": print(k, ":", v)

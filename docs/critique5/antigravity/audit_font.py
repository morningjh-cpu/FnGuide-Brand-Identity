"""FnGuide Logotype v1.34 기술·윤곽·치수 정밀 측정 (안티그라비티 5차 크리틱)"""
import os, sys, math
from collections import defaultdict
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import RecordingPen

sys.path.insert(0, os.path.dirname(__file__))
from geom import FontObj, FONTS, scan_x_at_y, scan_y_at_x


def glyph_bounds(tt, gname):
    gs = tt.getGlyphSet()
    bp = BoundsPen(gs)
    gs[gname].draw(bp)
    return bp.bounds


def get_kern_map(tt):
    kerns = {}
    if "GPOS" not in tt:
        return kerns
    gpos = tt["GPOS"].table
    if not gpos.LookupList:
        return kerns
    for lookup in gpos.LookupList.Lookup:
        if lookup.LookupType != 2:
            continue
        for sub in lookup.SubTable:
            if sub.Format == 1:
                for lg, pset in zip(sub.Coverage.glyphs, sub.PairSet):
                    for pvr in pset.PairValueRecord:
                        v = pvr.Value1.XAdvance if pvr.Value1 and pvr.Value1.XAdvance else 0
                        if v:
                            kerns[(lg, pvr.SecondGlyph)] = kerns.get((lg, pvr.SecondGlyph), 0) + v
            elif sub.Format == 2:
                cov = set(sub.Coverage.glyphs)
                c1_map = defaultdict(list)
                for g in cov:
                    c1_map[sub.ClassDef1.classDefs.get(g, 0)].append(g)
                c2_map = defaultdict(list)
                for g in tt.getGlyphOrder():
                    c2_map[sub.ClassDef2.classDefs.get(g, 0)].append(g)
                for i, c1rec in enumerate(sub.Class1Record):
                    for j, c2rec in enumerate(c1rec.Class2Record):
                        v = c2rec.Value1.XAdvance if c2rec.Value1 and c2rec.Value1.XAdvance else 0
                        if v:
                            for lg in c1_map[i]:
                                for rg in c2_map[j]:
                                    kerns[(lg, rg)] = kerns.get((lg, rg), 0) + v
    return kerns


def seg_intersect(a, b, c, d):
    """선분 ab 와 cd 가 끝점 공유 없이 실제로 교차하는지 판별"""
    def ccw(p1, p2, p3):
        return (p3[1]-p1[1])*(p2[0]-p1[0]) - (p2[1]-p1[1])*(p3[0]-p1[0])
    # bbox quick reject
    if max(a[0], b[0]) < min(c[0], d[0]) - 1e-6 or max(c[0], d[0]) < min(a[0], b[0]) - 1e-6:
        return False
    if max(a[1], b[1]) < min(c[1], d[1]) - 1e-6 or max(c[1], d[1]) < min(a[1], b[1]) - 1e-6:
        return False
    # shared endpoint check
    for p in (a, b):
        for q in (c, d):
            if abs(p[0]-q[0]) < 1e-3 and abs(p[1]-q[1]) < 1e-3:
                return False
    d1, d2 = ccw(a, b, c), ccw(a, b, d)
    d3, d4 = ccw(c, d, a), ccw(c, d, b)
    return (d1 * d2 < -1e-4) and (d3 * d4 < -1e-4)


def check_overlaps(fobj):
    issues = []
    for g in fobj.tt.getGlyphOrder():
        if g == ".notdef":
            continue
        polys = fobj.polys(g, steps=12)
        if not polys:
            continue
        segs = []
        for ci, poly in enumerate(polys):
            for si in range(len(poly) - 1):
                a, b = poly[si], poly[si+1]
                if abs(a[0]-b[0]) < 1e-4 and abs(a[1]-b[1]) < 1e-4:
                    continue
                segs.append((ci, si, a, b))
        hits = 0
        for i in range(len(segs)):
            ci1, si1, a, b = segs[i]
            for j in range(i + 1, len(segs)):
                ci2, si2, c, d = segs[j]
                if ci1 == ci2 and abs(si1 - si2) <= 1:
                    continue
                if seg_intersect(a, b, c, d):
                    hits += 1
        if hits:
            issues.append((g, hits))
    return issues


def main():
    f34 = FontObj(FONTS["FnGuide v1.34"])
    f33 = FontObj(FONTS["FnGuide v1.33"])
    flg = FontObj(FONTS["FnGuide (logo)"])
    tt34, tt33 = f34.tt, f33.tt
    cmap34 = tt34.getBestCmap()

    print("=== 1. v1.33 vs v1.34 글리프 변경 목록 ===")
    gs34, gs33 = tt34.getGlyphSet(), tt33.getGlyphSet()
    hm34, hm33 = tt34["hmtx"], tt33["hmtx"]
    changed_outline, changed_width = [], []
    for g in tt34.getGlyphOrder():
        if g not in gs33:
            print(f"  [추가] {g}")
            continue
        p34, p33 = RecordingPen(), RecordingPen()
        gs34[g].draw(p34); gs33[g].draw(p33)
        if p34.value != p33.value:
            changed_outline.append(g)
        if hm34[g] != hm33[g]:
            changed_width.append((g, hm33[g], hm34[g]))
    print(f"윤곽 변경 ({len(changed_outline)}개): {', '.join(changed_outline)}")
    print(f"폭/LSB 변경 ({len(changed_width)}개):")
    for g, old, new in changed_width:
        print(f"  {g}: {old} -> {new}")

    print("\n=== 2. LATTE HOTEL TNT 윤곽·가로획 차이 상세 (v1.33 vs v1.34) ===")
    for ch in "LATEHON":
        g = cmap34[ord(ch)]
        b33 = glyph_bounds(tt33, g)
        b34 = glyph_bounds(tt34, g)
        p33, p34 = RecordingPen(), RecordingPen()
        gs33[g].draw(p33); gs34[g].draw(p34)
        c33 = sum(1 for op, _ in p33.value if op == "moveTo")
        c34 = sum(1 for op, _ in p34.value if op == "moveTo")
        midx = int((b34[0] + b34[2]) / 2)
        # T 의 경우 midx 가 세로 기둥이라 오른쪽 75% 지점도 측정
        q3x = int(b34[0] + (b34[2] - b34[0]) * 0.78)
        y33 = scan_y_at_x(f33.polys(g), q3x)
        y34 = scan_y_at_x(f34.polys(g), q3x)
        s33 = [(round(y33[i],1), round(y33[i+1],1), round(y33[i+1]-y33[i],1)) for i in range(0, len(y33)-1, 2)]
        s34 = [(round(y34[i],1), round(y34[i+1],1), round(y34[i+1]-y34[i],1)) for i in range(0, len(y34)-1, 2)]
        x33 = scan_x_at_y(f33.polys(g), 350)
        x34 = scan_x_at_y(f34.polys(g), 350)
        hs33 = [round(x33[i+1]-x33[i], 1) for i in range(0, len(x33)-1, 2)]
        hs34 = [round(x34[i+1]-x34[i], 1) for i in range(0, len(x34)-1, 2)]
        print(f"  {ch}: contours {c33}->{c34} | bounds {tuple(round(v,1) for v in b33)} -> {tuple(round(v,1) for v in b34)}")
        print(f"     bar@x={q3x}: v33={s33} -> v34={s34} | stem@y=350: v33={hs33} -> v34={hs34}")

    print("\n=== 3. S-24 숫자(0~9) 및 기준 글자(H, I, l, n, F) 높이·기둥 굵기·폭 ===")
    for ch in "HIlFn0123456789":
        g = cmap34[ord(ch)]
        b = glyph_bounds(tt34, g)
        w, lsb = hm34[g]
        rsb = w - b[2]
        polys = f34.polys(g)
        xs200 = scan_x_at_y(polys, 200)
        xs350 = scan_x_at_y(polys, 350)
        st200 = [round(xs200[i+1]-xs200[i], 1) for i in range(0, len(xs200)-1, 2)]
        st350 = [round(xs350[i+1]-xs350[i], 1) for i in range(0, len(xs350)-1, 2)]
        print(f"  {ch:2s} ({g:7s}): adv={w:4d} lsb={lsb:4d} rsb={rsb:4.0f} | yMin={b[1]:4.0f} yMax={b[3]:4.0f} H={b[3]-b[1]:4.0f} | xW={b[2]-b[0]:4.0f} | st@200={st200} st@350={st350}")

    print("\n=== 4. 비교 서체들의 숫자 높이(0,1,2) vs 대문자 H 높이 비율 ===")
    for cname in ["FnGuide v1.34", "Avenir Next Demi", "Helvetica Neue Medium", "Inter Medium", "Rotis Semi Sans Bold", "DIN Medium", "Candara Bold"]:
        if not os.path.exists(FONTS[cname]):
            continue
        fc = FontObj(FONTS[cname])
        cm = fc.tt.getBestCmap()
        bh = glyph_bounds(fc.tt, cm[ord("H")])
        b1 = glyph_bounds(fc.tt, cm[ord("1")])
        b0 = glyph_bounds(fc.tt, cm[ord("0")])
        b2 = glyph_bounds(fc.tt, cm[ord("2")])
        hH = bh[3] - bh[1]
        # stem widths at mid-height
        ymid = bh[1] + hH * 0.5
        xh = scan_x_at_y(fc.polys(cm[ord("H")]), ymid)
        x1 = scan_x_at_y(fc.polys(cm[ord("1")]), ymid)
        stH = round(xh[1]-xh[0], 1) if len(xh) >= 2 else 0
        st1 = round(x1[1]-x1[0], 1) if len(x1) >= 2 else 0
        print(f"  {cname:22s}: H={bh[3]:.0f}, 1={b1[3]:.0f}({b1[3]/bh[3]:.3f}), 0={b0[3]:.0f}({b0[3]/bh[3]:.3f}), 2={b2[3]:.0f}({b2[3]/bh[3]:.3f}) | stem H={stH}, 1={st1} (1/H={st1/stH if stH else 0:.2f})")

    print("\n=== 5. S-25 I vs l 정밀 비교 (v1.34 vs logo-font) ===")
    for label, fobj in [("v1.34", f34), ("logo-font", flg)]:
        cm = fobj.tt.getBestCmap()
        for ch in ["I", "l"]:
            if ord(ch) not in cm:
                print(f"  [{label}] {ch}: 없음")
                continue
            g = cm[ord(ch)]
            b = glyph_bounds(fobj.tt, g)
            w, lsb = fobj.tt["hmtx"][g]
            polys = fobj.polys(g)
            print(f"  [{label}] {ch}: adv={w} bounds={tuple(round(v,1) for v in b)}")
            for y in [5, 30, 80, 350, 660, 695]:
                xs = scan_x_at_y(polys, y)
                segs = [(round(xs[i],1), round(xs[i+1],1), round(xs[i+1]-xs[i],1)) for i in range(0, len(xs)-1, 2)]
                print(f"      y={y:3d}: {segs}")

    print("\n=== 6. v1.34 주요 기호·합자 치수 ===")
    for ch in "&Xz s%‰…®™*▲▼°₩":
        if ch == " ":
            continue
        g = cmap34[ord(ch)]
        b = glyph_bounds(tt34, g)
        w, _ = hm34[g]
        print(f"  {ch} ({g:12s}): adv={w:4d} bbox=({b[0]:4.0f}, {b[1]:4.0f}, {b[2]:4.0f}, {b[3]:4.0f}) H={b[3]-b[1]:4.0f}")
    for g in ["fi", "fl", "ff", "ffi", "ffl", "f_b", "f_h", "f_k", "f_t", "f_j", "fb", "fh", "fk", "ft", "fj"]:
        if g in gs34:
            b = glyph_bounds(tt34, g)
            w, _ = hm34[g]
            p = RecordingPen(); gs34[g].draw(p)
            nc = sum(1 for op, _ in p.value if op == "moveTo")
            print(f"  lig {g:8s}: adv={w:4d} contours={nc} bbox=({b[0]:4.0f}, {b[1]:4.0f}, {b[2]:4.0f}, {b[3]:4.0f})")

    print("\n=== 7. v1.33 -> v1.34 커닝 변경 내역 ===")
    k33 = get_kern_map(tt33)
    k34 = get_kern_map(tt34)
    all_keys = sorted(set(k33) | set(k34))
    diffs = [(k, k33.get(k, 0), k34.get(k, 0)) for k in all_keys if k33.get(k, 0) != k34.get(k, 0)]
    print(f"총 커닝 쌍: v1.33={len(k33)}, v1.34={len(k34)}, 변경={len(diffs)}쌍")
    for (l, r), o, n in diffs:
        print(f"  {l:10s} - {r:10s}: {o:+4d} -> {n:+4d} (diff {n-o:+4d})")

    print("\n=== 8. v1.34 의심 쌍의 현재 커닝값 ===")
    check_pairs = [
        ("a","G"), ("d","G"), ("y","G"), ("n","G"), ("o","G"), ("x","G"), ("e","G"),
        ("q","u"), ("r","u"), ("f_t","y"), ("ft","y"), ("t","y"), ("f","a"), ("f","e"), ("f","o"),
        ("A","I"), ("I","M"), ("P","I"), ("P","F"), ("F","G"), ("E","S"),
        ("y","W"), ("n","W"), ("n","Y"), ("n","T"), ("n","A"), ("n","I"), ("n","K"), ("n","E"), ("n","S"),
        ("Y","i"), ("K","Y"), ("Y","C"), ("L","A"), ("A","T"), ("T","A"),
        ("one","one"), ("one","zero"), ("H","one"), ("seven","percent"),
    ]
    for l, r in check_pairs:
        if (l in gs34) and (r in gs34):
            print(f"  {l:6s} - {r:8s}: kern = {k34.get((l, r), 0):+4d}")

    print("\n=== 9. v1.33 vs v1.34 윤곽 교차(겹침) 전수 검사 ===")
    ov33 = check_overlaps(f33)
    ov34 = check_overlaps(f34)
    print(f"  v1.33 교차 글리프 ({len(ov33)}개): {ov33[:25]}")
    print(f"  v1.34 교차 글리프 ({len(ov34)}개): {ov34[:25]}")


if __name__ == "__main__":
    main()

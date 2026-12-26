"""2차 정밀 분석: X 교차 원인, 실제 HarfBuzz 커닝 차이, PC 설치 비교 서체 탐색, S-26 전수 스캔(26x26 대문자 + a..z+G/W)"""
import os, sys, glob, math, statistics as st
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import RecordingPen

sys.path.insert(0, os.path.dirname(__file__))
from geom import FontObj, FONTS, scan_x_at_y, ROOT

def hb_kern(f, text):
    """HarfBuzz 실제 조판으로 2글자(또는 합자+글자) 순수 커닝값 계산"""
    g_on, adv_on = f.shape(text, {"kern": True, "liga": True})
    g_off, adv_off = f.shape(text, {"kern": False, "liga": True})
    return adv_on - adv_off, [g for g, _, _ in g_on]

def pair_metrics(f, text, cap, y_max=700):
    glyphs, _ = f.shape(text)
    if len(glyphs) < 2:
        return None
    s = 700.0 / cap
    g1, gx1, gy1 = glyphs[-2]
    g2, gx2, gy2 = glyphs[-1]
    p1 = [[((gx1 + x)*s, (gy1 + y)*s) for x, y in poly] for poly in f.polys(g1, steps=20)]
    p2 = [[((gx2 + x)*s, (gy2 + y)*s) for x, y in poly] for poly in f.polys(g2, steps=20)]
    both, opt = [], []
    for y in range(2, y_max, 5):
        x1 = scan_x_at_y(p1, y)
        x2 = scan_x_at_y(p2, y)
        if x1 and x2:
            d = x2[0] - x1[-1]
            both.append(d)
            opt.append(min(d, 400.0))
        else:
            opt.append(400.0)
    return (min(both) if both else None, st.median(both) if both else None, sum(opt)/len(opt))

def main():
    f34 = FontObj(FONTS["FnGuide v1.34"])
    f33 = FontObj(FONTS["FnGuide v1.33"])
    gs34 = f34.tt.getGlyphSet()

    print("=== 1. X 윤곽 정밀 점검 (v1.34) ===")
    p = RecordingPen()
    gs34["X"].draw(p)
    print(f"X commands ({len(p.value)}개):")
    for idx, cmd in enumerate(p.value):
        print(f"  {idx:2d}: {cmd}")
    # find intersecting segments in X
    from audit_font import seg_intersect
    polys = f34.polys("X", steps=12)
    print(f"X contours={len(polys)}, lengths={[len(pl) for pl in polys]}")
    segs = []
    for ci, pl in enumerate(polys):
        for si in range(len(pl)-1):
            segs.append((ci, si, pl[si], pl[si+1]))
    for i in range(len(segs)):
        ci1, si1, a, b = segs[i]
        for j in range(i+1, len(segs)):
            ci2, si2, c, d = segs[j]
            if ci1 == ci2 and abs(si1 - si2) <= 1:
                continue
            if seg_intersect(a, b, c, d):
                print(f"  교차 발견: c{ci1}[{si1}] {tuple(round(v,2) for v in a)}->{tuple(round(v,2) for v in b)} X c{ci2}[{si2}] {tuple(round(v,2) for v in c)}->{tuple(round(v,2) for v in d)}")

    print("\n=== 2. v1.34 수정 쌍의 실제 HarfBuzz 커닝값 (v1.33 -> v1.34) ===")
    pairs = ["FG", "ES", "PI", "e.", ".c", "iV", "dV", "lV", "iW", "dW", "lW", "fa", "fe", "°C", "₩1", "₩2", "aG", "dG", "yG", "nG", "oG", "qu", "ru", "fty", "ty", "AI", "IM", "PF"]
    for t in pairs:
        k33, g33 = hb_kern(f33, t)
        k34, g34 = hb_kern(f34, t)
        print(f"  {t:4s} ({','.join(g34):10s}): v1.33={k33:+4d} -> v1.34={k34:+4d} (diff {k34-k33:+4d})")

    print("\n=== 3. PC 설치 비교 서체 탐색 ===")
    candidates = [
        ("Georgia", "C:/Windows/Fonts/georgia.ttf"),
        ("Georgia Bold", "C:/Windows/Fonts/georgiab.ttf"),
        ("Times New Roman", "C:/Windows/Fonts/times.ttf"),
        ("Times Bold", "C:/Windows/Fonts/timesbd.ttf"),
        ("Palatino Linotype", "C:/Windows/Fonts/pala.ttf"),
        ("Cambria", "C:/Windows/Fonts/cambria.ttc"),
        ("Constantia Bold", "C:/Windows/Fonts/constanb.ttf"),
        ("Candara Bold", "C:/Windows/Fonts/Candarab.ttf"),
        ("Segoe UI Semibold", "C:/Windows/Fonts/seguisb.ttf"),
        ("Arial", "C:/Windows/Fonts/arial.ttf"),
        ("Calibri Bold", "C:/Windows/Fonts/calibrib.ttf"),
        ("Garamond", "C:/Windows/Fonts/GARA.TTF"),
        ("Bahnschrift", "C:/Windows/Fonts/bahnschrift.ttf"),
    ]
    # Also scan user fonts folder
    uf = os.path.expanduser("~") + "/AppData/Local/Microsoft/Windows/Fonts"
    if os.path.isdir(uf):
        print("  User Fonts:", os.listdir(uf)[:30])
    found = []
    for name, path in candidates:
        if os.path.exists(path):
            found.append((name, path))
    print("  Found System Fonts:", [n for n, _ in found])

    print("\n=== 4. 비교 서체별 S-22 / S-23 / S-24 실측 ===")
    cmp_list = [("FnGuide v1.34", FONTS["FnGuide v1.34"])] + [
        (n, p) for n, p in found if n in ("Georgia Bold", "Times Bold", "Constantia Bold", "Candara Bold", "Segoe UI Semibold", "Palatino Linotype")
    ]
    for name, path in cmp_list:
        fc = FontObj(path)
        cm = fc.tt.getBestCmap()
        bpH = BoundsPen(fc.gs); fc.gs[cm[ord("H")]].draw(bpH); cap = bpH.bounds[3]
        bpx = BoundsPen(fc.gs); fc.gs[cm[ord("x")]].draw(bpx); xh = bpx.bounds[3]
        bp1 = BoundsPen(fc.gs); fc.gs[cm[ord("1")]].draw(bp1); h1 = bp1.bounds[3]
        bp0 = BoundsPen(fc.gs); fc.gs[cm[ord("0")]].draw(bp0); h0 = bp0.bounds[3]
        # stem of H (left stem at y=cap*0.25) vs stem of 1 (at y=h1*0.4)
        xH = scan_x_at_y(fc.polys(cm[ord("H")]), cap * 0.25)
        x1 = scan_x_at_y(fc.polys(cm[ord("1")]), h1 * 0.40)
        stH = (xH[1] - xH[0]) if len(xH) >= 2 else 0
        st1 = (x1[1] - x1[0]) if len(x1) >= 2 else 0
        # S-22 ratios
        base_nH = pair_metrics(fc, "nH", cap, 700)[2]
        s22_str = " ".join(f"{t}:{pair_metrics(fc,t,cap,700)[0]:.0f}/{pair_metrics(fc,t,cap,700)[2]/base_nH:.2f}" for t in ["nG","oG","aG","dG","yG"])
        # S-23 ratios (xh zone)
        ytop = int(round(xh * 700.0 / cap))
        base_nn = pair_metrics(fc, "nn", cap, ytop)[2]
        s23_str = " ".join(f"{t}:{pair_metrics(fc,t,cap,ytop)[0]:.0f}/{pair_metrics(fc,t,cap,ytop)[2]/base_nn:.2f}" for t in ["nn","qu","ru","ty","fty"])
        print(f"  [{name:18s}] 1/H_ht={h1/cap:.3f} 0/H_ht={h0/cap:.3f} st1/stH={st1/stH if stH else 0:.2f} (H={stH:.0f},1={st1:.0f})")
        print(f"      S-22(min/nH비): {s22_str}")
        print(f"      S-23(min/nn비): {s23_str}")

    print("\n=== 5. S-26: 대문자 26x26(676쌍) 전수 스캔 — 최소거리<25 또는 극단 이상치 ===")
    cap34 = 700.0
    hh34 = pair_metrics(f34, "HH", cap34, 700)[2]
    all_uu = []
    for a in "ABCDEFGHIJKLMNOPQRSTUVWXYZ":
        for b in "ABCDEFGHIJKLMNOPQRSTUVWXYZ":
            m = pair_metrics(f34, a+b, cap34, 700)
            all_uu.append((a+b, m[0], m[1], m[2], m[2]/hh34))
    all_uu.sort(key=lambda x: x[1])
    print("  [최소거리 가장 좁은 20쌍 (충돌 위험)]")
    for t, mn, md, op, r in all_uu[:20]:
        print(f"    {t}: 최소={mn:4.0f} 중앙={md:4.0f} 평균={op:5.1f} (HH비={r:.2f})")
    all_uu.sort(key=lambda x: x[3])
    print("  [평균간격 가장 좁은 15쌍]")
    for t, mn, md, op, r in all_uu[:15]:
        print(f"    {t}: 최소={mn:4.0f} 중앙={md:4.0f} 평균={op:5.1f} (HH비={r:.2f})")
    print("  [평균간격 가장 넓은 15쌍]")
    for t, mn, md, op, r in all_uu[-15:]:
        print(f"    {t}: 최소={mn:4.0f} 중앙={md:4.0f} 평균={op:5.1f} (HH비={r:.2f})")

    print("\n=== 6. S-26: 소문자 a..z + G / W / I 전수 스캔 (최소거리 하위 12쌍씩) ===")
    base34 = pair_metrics(f34, "nH", cap34, 700)[2]
    for target in ["G", "W", "I", "T"]:
        rows = []
        for ch in "abcdefghijklmnopqrstuvwxyz":
            m = pair_metrics(f34, ch + target, cap34, 700)
            rows.append((ch+target, m[0], m[1], m[2], m[2]/base34))
        rows.sort(key=lambda x: x[3])
        tight_avg = ", ".join(f"{t}({mn:.0f}/{r:.2f})" for t, mn, md, op, r in rows[:6])
        rows.sort(key=lambda x: x[1])
        tight_min = ", ".join(f"{t}({mn:.0f}/{r:.2f})" for t, mn, md, op, r in rows[:6])
        print(f"  *+{target} 평균좁음: {tight_avg}")
        print(f"  *+{target} 최소좁음: {tight_min}")

    print("\n=== 7. 숫자 1 vs one.tf 및 숫자끼리 쌍 간격 ===")
    for gname in ["one", "one.tf"]:
        if gname in gs34:
            bp = BoundsPen(gs34); gs34[gname].draw(bp)
            w, lsb = f34.tt["hmtx"][gname]
            xs = scan_x_at_y(f34.polys(gname), 300)
            st1 = round(xs[1]-xs[0], 1) if len(xs) >= 2 else 0
            print(f"  {gname:8s}: adv={w} lsb={lsb} bbox={tuple(round(v,1) for v in bp.bounds)} stem@300={st1}")
    for dp in ["11", "10", "01", "20", "02", "26", "17", "7%", "H1", "I1", "1%"]:
        m = pair_metrics(f34, dp, cap34, 700)
        print(f"  {dp:3s}: 최소={m[0]:4.0f} 중앙={m[1]:4.0f} 평균={m[2]:5.1f}")


if __name__ == "__main__":
    main()

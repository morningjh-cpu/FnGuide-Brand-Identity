"""전체 글자 쌍 이상치(충돌/구멍) 전수 스캔 + v1.34 글리프 정렬/윤곽 품질 점검"""
import os, sys, statistics as st
from fontTools.pens.boundsPen import BoundsPen

sys.path.insert(0, os.path.dirname(__file__))
from geom import FontObj, FONTS, scan_x_at_y


def hb_kern(f, text):
    _, a1 = f.shape(text, {"kern": True, "liga": True})
    _, a0 = f.shape(text, {"kern": False, "liga": True})
    return a1 - a0


def quick_pair(f, g1, g2, kern_val, y_max=700, step=10):
    """이미 계산된 글리프 폴리곤으로 빠른 스캔 (step=10)"""
    adv1 = f.tt["hmtx"][g1][0]
    dx = adv1 + kern_val
    p1 = f.polys(g1, steps=10)
    p2 = f.polys(g2, steps=10)
    both, opt = [], []
    for y in range(5, y_max, step):
        x1 = scan_x_at_y(p1, y)
        x2 = scan_x_at_y(p2, y)
        if x1 and x2:
            d = (x2[0] + dx) - x1[-1]
            both.append(d)
            opt.append(min(d, 400.0))
        else:
            opt.append(400.0)
    return (min(both) if both else 999, st.median(both) if both else 999, sum(opt)/len(opt))


def main():
    f34 = FontObj(FONTS["FnGuide v1.34"])
    tt34 = f34.tt
    hm34 = tt34["hmtx"]
    cm34 = tt34.getBestCmap()

    print("=== 1. XI/XK/YI/YK/VI/VK/WI/WK vs XH/YH/VH/WH 커닝·LSB 원인 ===")
    for ch in "HIKELMNPRBDF":
        bp = BoundsPen(f34.gs); f34.gs[ch].draw(bp)
        w, lsb = hm34[ch]
        ks = [f"{a}{ch}:{hb_kern(f34, a+ch):+d}" for a in "XYVW"]
        print(f"  {ch}: adv={w:3d} lsb={lsb:3d} xMin={bp.bounds[0]:3.0f} | " + " ".join(ks))

    print("\n=== 2. 소문자 x 소문자 (676쌍) 충돌 위험 (min < 25, 합자 제외 실제 2글리프) ===")
    ll_tight = []
    for a in "abcdefghijklmnopqrstuvwxyz":
        for b in "abcdefghijklmnopqrstuvwxyz":
            g_on, adv_on = f34.shape(a + b, {"kern": True, "liga": True})
            if len(g_on) < 2:
                continue  # 합자(fi, fl 등)로 합쳐진 쌍
            g1, gx1, _ = g_on[0]
            g2, gx2, _ = g_on[1]
            dx = gx2 - gx1
            k = dx - hm34[g1][0]
            mn, md, op = quick_pair(f34, g1, g2, k, y_max=500, step=5)
            if mn < 25:
                ll_tight.append((a+b, k, mn, md, op))
    ll_tight.sort(key=lambda x: x[2])
    print(f"  총 {len(ll_tight)}쌍 (min < 25):")
    for t, k, mn, md, op in ll_tight[:35]:
        print(f"    {t}: kern={k:+4d} | min={mn:5.1f} med={md:5.1f} avg@500={op:5.1f}")

    print("\n=== 3. 합자(f_t, f_f, f_l, f_i 등) + 소문자 충돌 위험 (min < 25) ===")
    lig_tight = []
    for lig_txt in ["ft", "ff", "fl", "fi", "fb", "fh", "fk"]:
        for b in "abcdefghijklmnopqrstuvwxyz":
            g_on, _ = f34.shape(lig_txt + b, {"kern": True, "liga": True})
            if len(g_on) != 2:
                continue
            g1, gx1, _ = g_on[0]
            g2, gx2, _ = g_on[1]
            k = (gx2 - gx1) - hm34[g1][0]
            mn, md, op = quick_pair(f34, g1, g2, k, y_max=500, step=5)
            if mn < 25:
                lig_tight.append((f"{lig_txt}+{b}({g1})", k, mn, md, op))
    lig_tight.sort(key=lambda x: x[2])
    for t, k, mn, md, op in lig_tight[:25]:
        print(f"    {t:14s}: kern={k:+4d} | min={mn:5.1f} med={md:5.1f} avg@500={op:5.1f}")

    print("\n=== 4. 대문자 x 소문자 (676쌍) 충돌 위험 (min < 25) ===")
    ul_tight = []
    for a in "ABCDEFGHIJKLMNOPQRSTUVWXYZ":
        for b in "abcdefghijklmnopqrstuvwxyz":
            g_on, _ = f34.shape(a + b, {"kern": True, "liga": True})
            g1, gx1, _ = g_on[0]
            g2, gx2, _ = g_on[1]
            k = (gx2 - gx1) - hm34[g1][0]
            mn, md, op = quick_pair(f34, g1, g2, k, y_max=700, step=5)
            if mn < 25:
                ul_tight.append((a+b, k, mn, md, op))
    ul_tight.sort(key=lambda x: x[2])
    print(f"  총 {len(ul_tight)}쌍 (min < 25):")
    for t, k, mn, md, op in ul_tight[:25]:
        print(f"    {t}: kern={k:+4d} | min={mn:5.1f} med={md:5.1f} avg@700={op:5.1f}")

    print("\n=== 5. 소문자 x 대문자 (CamelCase 브랜드명) 충돌 위험 (min < 35) 또는 평균 < 185 ===")
    lu_issues = []
    for a in "abcdefghijklmnopqrstuvwxyz":
        for b in "ABCDEFGHIJKLMNOPQRSTUVWXYZ":
            g_on, _ = f34.shape(a + b, {"kern": True, "liga": True})
            g1, gx1, _ = g_on[0]
            g2, gx2, _ = g_on[1]
            k = (gx2 - gx1) - hm34[g1][0]
            mn, md, op = quick_pair(f34, g1, g2, k, y_max=700, step=10)
            if mn < 35 or op < 180:
                lu_issues.append((a+b, k, mn, md, op))
    lu_issues.sort(key=lambda x: x[2])
    print(f"  [최소거리 < 35 ({sum(1 for x in lu_issues if x[2]<35)}쌍)]")
    for t, k, mn, md, op in [x for x in lu_issues if x[2] < 35][:25]:
        print(f"    {t}: kern={k:+4d} | min={mn:5.1f} med={md:5.1f} avg@700={op:5.1f}")
    lu_issues.sort(key=lambda x: x[4])
    print(f"  [평균거리 < 180 ({sum(1 for x in lu_issues if x[4]<180)}쌍)]")
    for t, k, mn, md, op in [x for x in lu_issues if x[4] < 180][:25]:
        print(f"    {t}: kern={k:+4d} | min={mn:5.1f} med={md:5.1f} avg@700={op:5.1f}")

    print("\n=== 6. 대문자·소문자 기준선/높이 이상치 점검 ===")
    for label, chars, exp_min, exp_max in [
        ("대문자(평평)", "BDEFHIKLMNPRTXZ", 0, 700),
        ("대문자(둥근/뾰족)", "ACGJOQSUWVY", -12, 712),
        ("소문자(평평)", "fhikmnrtuvwxz", 0, 500),
        ("소문자(둥근)", "acdeos", -12, 512),
    ]:
        print(f"  [{label}]")
        for ch in chars:
            bp = BoundsPen(f34.gs); f34.gs[ch].draw(bp)
            b = bp.bounds
            if abs(b[1] - exp_min) > 2 and ch not in "fhiklt":
                print(f"    {ch}: yMin={b[1]:.1f} (기준 {exp_min}) yMax={b[3]:.1f}")
            elif abs(b[3] - exp_max) > 2 and ch not in "bdfhklti":
                print(f"    {ch}: yMin={b[1]:.1f} yMax={b[3]:.1f} (기준 {exp_max})")
            elif ch in "X":
                print(f"    {ch}: yMin={b[1]:.1f} yMax={b[3]:.1f}")


if __name__ == "__main__":
    main()

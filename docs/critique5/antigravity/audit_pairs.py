"""FnGuide Logotype v1.34 쌍 간격 정밀 실측 (안티그라비티 5차 크리틱, matplotlib 미사용)"""
import os, sys, statistics as st
from fontTools.pens.boundsPen import BoundsPen

sys.path.insert(0, os.path.dirname(__file__))
from geom import FontObj, FONTS, scan_x_at_y


def shifted_polys(f, gname, gx, gy, scale):
    res = []
    for poly in f.polys(gname, steps=20):
        res.append([((gx + x) * scale, (gy + y) * scale) for x, y in poly])
    return res


def pair_metrics(f, text, cap, y_max=700):
    glyphs, _ = f.shape(text)
    if len(glyphs) < 2:
        return None
    s = 700.0 / cap
    g1, gx1, gy1 = glyphs[-2]
    g2, gx2, gy2 = glyphs[-1]
    p1 = shifted_polys(f, g1, gx1, gy1, s)
    p2 = shifted_polys(f, g2, gx2, gy2, s)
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
    return (
        min(both) if both else None,
        st.median(both) if both else None,
        sum(opt) / len(opt),
        [g for g, _, _ in glyphs],
    )


def load_with_cap(name):
    f = FontObj(FONTS[name])
    bp = BoundsPen(f.gs)
    f.gs[f.tt.getBestCmap()[ord("H")]].draw(bp)
    cap = bp.bounds[3]
    bp_x = BoundsPen(f.gs)
    f.gs[f.tt.getBestCmap()[ord("x")]].draw(bp_x)
    xh = bp_x.bounds[3]
    return f, cap, xh


def main():
    cmp_names = [
        "FnGuide v1.34",
        "FnGuide v1.33",
        "Avenir Next Demi",
        "Helvetica Neue Medium",
        "Inter Medium",
        "Rotis Semi Sans Bold",
        "DIN Medium",
        "Candara Bold",
    ]
    loaded = {n: load_with_cap(n) for n in cmp_names if os.path.exists(FONTS[n])}

    print("=== 1. S-22: 소문자 + G 비교 (cap=700, y=0..700, nH 비율) ===")
    s22 = ["nH", "nG", "oG", "aG", "dG", "yG", "xG", "eG", "yW", "nW"]
    for name, (f, cap, xh) in loaded.items():
        base = pair_metrics(f, "nH", cap, 700)[2]
        vals = []
        for t in s22:
            m = pair_metrics(f, t, cap, 700)
            vals.append(f"{t}:{m[0]:3.0f}/{m[1]:3.0f}/{m[2]:3.0f}({m[2]/base:.2f})")
        print(f"[{name:22s}] " + " | ".join(vals))

    print("\n=== 1b. S-22: 소문자 구간(y=0..xh)으로 본 소문자 + G (nH@xh 기준) ===")
    for name, (f, cap, xh) in loaded.items():
        ytop = int(round(xh * 700.0 / cap))
        base = pair_metrics(f, "nH", cap, ytop)[2]
        vals = []
        for t in ["nH", "nG", "oG", "aG", "dG", "yG", "xG", "eG"]:
            m = pair_metrics(f, t, cap, ytop)
            vals.append(f"{t}:{m[0]:3.0f}/{m[1]:3.0f}/{m[2]:3.0f}({m[2]/base:.2f})")
        print(f"[{name:22s}] " + " | ".join(vals))

    print("\n=== 2. S-23: 좁은 쌍 (소문자 구간 y=0..xh, nn 기준 비율) ===")
    s23 = ["nn", "nu", "qu", "ru", "ty", "fty", "tr", "um", "rn", "ri", "pu", "lu"]
    for name, (f, cap, xh) in loaded.items():
        ytop = int(round(xh * 700.0 / cap))
        base = pair_metrics(f, "nn", cap, ytop)[2]
        vals = []
        for t in s23:
            m = pair_metrics(f, t, cap, ytop)
            if m and m[0] is not None:
                vals.append(f"{t}:{m[0]:3.0f}/{m[1]:3.0f}/{m[2]:3.0f}({m[2]/base:.2f})")
            else:
                vals.append(f"{t}:-")
        print(f"[{name:22s}] (xh={ytop}) " + " | ".join(vals))

    print("\n=== 3. v1.34 수정 쌍 (cap=700, y=0..700) ===")
    fixed = ["nH", "FG", "ES", "PI", "e.", ".c", "iV", "dV", "lV", "iW", "dW", "lW", "fa", "fe", "°C", "₩1"]
    for name in ["FnGuide v1.33", "FnGuide v1.34", "Avenir Next Demi", "Helvetica Neue Medium", "Rotis Semi Sans Bold"]:
        if name not in loaded:
            continue
        f, cap, _ = loaded[name]
        base = pair_metrics(f, "nH", cap, 700)[2]
        vals = []
        for t in fixed:
            try:
                m = pair_metrics(f, t, cap, 700)
                if m and m[0] is not None:
                    vals.append(f"{t}:{m[0]:3.0f}/{m[1]:3.0f}/{m[2]:3.0f}({m[2]/base:.2f})")
                elif m:
                    vals.append(f"{t}:-/-/ {m[2]:3.0f}({m[2]/base:.2f})")
            except Exception:
                vals.append(f"{t}:NA")
        print(f"[{name:22s}] " + " | ".join(vals))

    print("\n=== 4. S-26: n + A..Z 전수 스캔 (FnGuide v1.34, y=0..700, nH 비율) ===")
    f34, cap34, xh34 = loaded["FnGuide v1.34"]
    base34 = pair_metrics(f34, "nH", cap34, 700)[2]
    n_upper = []
    for ch in "ABCDEFGHIJKLMNOPQRSTUVWXYZ":
        m = pair_metrics(f34, "n" + ch, cap34, 700)
        n_upper.append((ch, m[0], m[1], m[2], m[2]/base34))
    n_upper.sort(key=lambda x: x[3])
    for ch, mn, md, op, r in n_upper:
        flag = " <-- 좁음?" if r < 0.85 or (mn is not None and mn < 35) else (" <-- 넓음?" if r > 1.35 else "")
        print(f"  n{ch}: 최소={mn:4.0f} 중앙={md:4.0f} 평균={op:5.1f} (nH비={r:.2f}){flag}")

    print("\n=== 5. 대문자 약어 주요 쌍 (FnGuide v1.34, HH 기준) ===")
    hh34 = pair_metrics(f34, "HH", cap34, 700)[2]
    print(f"  HH 평균={hh34:.1f}")
    acronyms = [
        "PF", "FG", "AI", "IM", "MS", "AR", "RE", "ES", "ET", "TF", "AP", "PI",
        "SG", "KY", "YC", "KO", "OS", "SP", "LA", "AT", "TA", "TO", "LT", "TL",
        "WA", "AV", "VY", "FA", "AF", "PA", "RT", "TY", "LV", "LW", "LY",
        "FI", "IN", "NA", "NC", "CI", "IA", "AL", "DA", "PL", "FO", "OR", "RM",
        "AN", "NN", "NU", "UA", "EP", "PO", "YI", "TV", "TW", "VA", "AW", "AY", "YA"
    ]
    rows = []
    for t in acronyms:
        m = pair_metrics(f34, t, cap34, 700)
        rows.append((t, m[0], m[1], m[2], m[2]/hh34))
    rows.sort(key=lambda x: x[3])
    for t, mn, md, op, r in rows:
        flag = ""
        if mn is not None and mn < 30:
            flag += " [최소<30]"
        if r < 0.72:
            flag += " [좁음]"
        elif r > 1.35:
            flag += " [넓음]"
        print(f"  {t}: 최소={mn:4.0f} 중앙={md:4.0f} 평균={op:5.1f} (HH비={r:.2f}){flag}")

    print("\n=== 6. 로고 19종 내부 인접 쌍 이상치 (v1.34) ===")
    logos19 = [
        "FnGuide.com", "DataGuide", "FnIndex", "WiseIndex", "CryptoGuide",
        "FundGuide", "PFGuide", "FnAIMS", "FnSpectrum", "FnARES",
        "CompanyGuide", "CompanyWise", "CompanyGlobal", "ETF Global",
        "Market Monitor", "FnSpace", "WiseReport", "FnAPI", "QuantiWise"
    ]
    nn34 = pair_metrics(f34, "nn", cap34, 500)[2]
    seen = set()
    logo_pairs = []
    for logo in logos19:
        for word in logo.split():
            for i in range(len(word) - 1):
                p = word[i:i+2]
                if p not in seen:
                    seen.add(p)
                    is_ll = p[0].islower() and p[1].islower()
                    ymax = 500 if is_ll else 700
                    base = nn34 if is_ll else (hh34 if (p[0].isupper() and p[1].isupper()) else base34)
                    m = pair_metrics(f34, p, cap34, ymax)
                    if m and m[0] is not None:
                        logo_pairs.append((p, "ll" if is_ll else ("UU" if p.isupper() else "mix"), m[0], m[1], m[2], m[2]/base, logo))
    logo_pairs.sort(key=lambda x: x[5])
    print("  [가장 좁은 18쌍]")
    for p, kind, mn, md, op, r, lg in logo_pairs[:18]:
        print(f"    {p} ({kind:3s}) [{lg:14s}]: 최소={mn:4.0f} 중앙={md:4.0f} 평균={op:5.1f} (비율={r:.2f})")
    print("  [가장 넓은 10쌍]")
    for p, kind, mn, md, op, r, lg in logo_pairs[-10:]:
        print(f"    {p} ({kind:3s}) [{lg:14s}]: 최소={mn:4.0f} 중앙={md:4.0f} 평균={op:5.1f} (비율={r:.2f})")


if __name__ == "__main__":
    main()

"""v1.34 변경 항목 정밀 검증 (합자 fl/ffl 꼬리 및 뒤 글자 간격, ▲▼ 높이, e..c 균형, X 자기교차, 수학기호 높이)"""
import os, sys
from fontTools.pens.boundsPen import BoundsPen

sys.path.insert(0, os.path.dirname(__file__))
from geom import FontObj, FONTS, scan_x_at_y
from audit_deep import pair_metrics, hb_kern


def main():
    f34 = FontObj(FONTS["FnGuide v1.34"])
    f33 = FontObj(FONTS["FnGuide v1.33"])
    cm34 = f34.tt.getBestCmap()
    cm33 = f33.tt.getBestCmap()

    print("=== 1. ▲▼ 및 수학 기호 높이·중심 비교 (v1.33 -> v1.34) ===")
    for ch in "+−=±×▲▼":
        g33 = cm33[ord(ch)]
        g34 = cm34[ord(ch)]
        b33 = BoundsPen(f33.gs); f33.gs[g33].draw(b33)
        b34 = BoundsPen(f34.gs); f34.gs[g34].draw(b34)
        c33 = (b33.bounds[1] + b33.bounds[3]) / 2
        c34 = (b34.bounds[1] + b34.bounds[3]) / 2
        h33 = b33.bounds[3] - b33.bounds[1]
        h34 = b34.bounds[3] - b34.bounds[1]
        print(f"  {ch} ({g34:8s}): v33 y=[{b33.bounds[1]:5.1f},{b33.bounds[3]:5.1f}] H={h33:5.1f} mid={c33:5.1f} -> v34 y=[{b34.bounds[1]:5.1f},{b34.bounds[3]:5.1f}] H={h34:5.1f} mid={c34:5.1f}")

    print("\n=== 2. fl / ffl 꼬리 추가 후 뒤 글자(o, e, a, u, y) 간격 (v1.33 -> v1.34) ===")
    for word in ["flo", "fle", "fla", "flu", "fly", "fflo", "ffle", "lo", "le", "la"]:
        m33 = pair_metrics(f33, word, 700, 500)
        m34 = pair_metrics(f34, word, 700, 500)
        k33, _ = hb_kern(f33, word)
        k34, _ = hb_kern(f34, word)
        print(f"  {word:5s}: v33(k={k33:+3d}) min={m33[0]:4.0f} avg={m33[2]:5.1f} -> v34(k={k34:+3d}) min={m34[0]:4.0f} avg={m34[2]:5.1f}")

    print("\n=== 3. e. / .c 간격 변화 (FnGuide.com) ===")
    for t in ["e.", ".c"]:
        m33 = pair_metrics(f33, t, 700, 500)
        m34 = pair_metrics(f34, t, 700, 500)
        print(f"  {t}: v33 min={m33[0]:4.0f} med={m33[1]:4.0f} avg@500={m33[2]:5.1f} -> v34 min={m34[0]:4.0f} med={m34[1]:4.0f} avg@500={m34[2]:5.1f}")

    print("\n=== 4. ₩ + 숫자(0~9) 및 °C 간격 변화 ===")
    for t in ["₩0", "₩1", "₩2", "₩5", "°C"]:
        m33 = pair_metrics(f33, t, 700, 700)
        m34 = pair_metrics(f34, t, 700, 700)
        print(f"  {t}: v33 min={m33[0]:4.0f} avg={m33[2]:5.1f} -> v34 min={m34[0]:4.0f} avg={m34[2]:5.1f}")

    print("\n=== 5. 전체 글리프 중 1~2단위 미세 역주행/중복점 점검 ===")
    from fontTools.pens.recordingPen import RecordingPen
    tiny_segs = []
    for g in f34.tt.getGlyphOrder():
        p = RecordingPen(); f34.gs[g].draw(p)
        cur = None
        for op, args in p.value:
            if op == "moveTo":
                cur = args[0]
            elif op == "lineTo":
                nxt = args[0]
                dist = ((nxt[0]-cur[0])**2 + (nxt[1]-cur[1])**2) ** 0.5
                if 0 < dist <= 2.5:
                    tiny_segs.append((g, cur, nxt, round(dist, 2)))
                cur = nxt
            elif op == "curveTo":
                cur = args[-1]
    print(f"  길이 <= 2.5단위 미세 직선 구간 ({len(tiny_segs)}건):")
    for item in tiny_segs:
        print("   ", item)


if __name__ == "__main__":
    main()

"""안티그라비티 4차 크리틱 근거 그림 생성 스크립트
출력: docs/critique4/img/A-*.png
실행: py docs/critique4/antigravity/make_figs.py
"""
import os, sys, math
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import PathPatch, Rectangle
from matplotlib.path import Path as MPath
from fontTools.pens.recordingPen import RecordingPen

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts" / "font_critique"))
import lib

OUT_DIR = ROOT / "docs/critique4/img"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# 한글 폰트 설정 (Windows Malgun Gothic)
plt.rcParams["font.family"] = "Malgun Gothic"
plt.rcParams["axes.unicode_minus"] = False

f133 = lib.load("FnGuide v1.33")
frotis = lib.load("Rotis Semi Sans Bold")
finter = lib.load("Inter Medium")
fav = lib.load("Avenir Next Demi")

def glyph_path(fo, gname, x0=0, y0=0, scale=1.0):
    V, C = [], []
    for op, pts in fo.rec(gname):
        P = [(x0 + px * scale, y0 + py * scale) for px, py in pts]
        V += P if P else [(0, 0)]
        C += {"M": [MPath.MOVETO], "L": [MPath.LINETO], "C": [MPath.CURVE4]*3,
              "Q": [MPath.CURVE3]*2, "Z": [MPath.CLOSEPOLY]}[op]
    return MPath(V, C)

def draw_glyph(ax, fo, gname, x0=0, y0=0, scale=1.0, fc="#111", ec="none", lw=0, alpha=1.0):
    p = glyph_path(fo, gname, x0, y0, scale)
    ax.add_patch(PathPatch(p, fc=fc, ec=ec, lw=lw, alpha=alpha))

def draw_nodes(ax, fo, gname, x0=0, y0=0, scale=1.0, color="#E11D48", ms=2.5):
    r = RecordingPen()
    fo.gs[gname].draw(r)
    xs, ys = [], []
    for op, a in r.value:
        if op in ("moveTo", "lineTo"):
            xs.append(x0 + a[0][0]*scale); ys.append(y0 + a[0][1]*scale)
        elif op == "curveTo":
            xs.append(x0 + a[2][0]*scale); ys.append(y0 + a[2][1]*scale)
    ax.plot(xs, ys, "o", color=color, ms=ms, zorder=5)

def cap_scale(fo):
    cm = fo.tt.getBestCmap()
    p = glyph_path(fo, cm[ord("H")])
    ys = p.vertices[:, 1]
    return 700.0 / (ys.max() - ys.min())

# ---------------------------------------------------------
# 1. A-01.png : 합자 결함 (f_i / f_f_i 유령 윤곽 + l vs f_l/f_f_l + b/h/k vs f_b/f_h/f_k)
# ---------------------------------------------------------
fig, axes = plt.subplots(1, 3, figsize=(15, 4.8), dpi=160)
fig.suptitle("A-01 / A-02: 합자 내부 잔여 윤곽선(f_i, f_f_i) 및 l 꼬리 누락·어센더 높이 불일치", fontsize=12, fontweight="bold")

# 좌: f_i 확대 (유령 윤곽 강조)
ax = axes[0]
draw_glyph(ax, f133, "f_i", 0, 0, 1.0, fc="#222", alpha=0.85)
# contour 1 강조: x=[372,377], y=[435,491]
ax.add_patch(Rectangle((355, 420), 40, 85, fill=False, ec="#E11D48", lw=1.8))
ax.annotate("잔여 직사각형 윤곽\nx=372~377 (폭 5)\ny=435~491 (높이 56)\n※ f_f_i에도 동일 복제",
            xy=(377, 463), xytext=(120, 120),
            fontsize=8.5, color="#B91C1C", fontweight="bold",
            bbox=dict(boxstyle="round,pad=0.3", fc="#FEF2F2", ec="#E11D48"),
            arrowprops=dict(arrowstyle="->", color="#E11D48", lw=1.5))
ax.set_xlim(-30, 560); ax.set_ylim(-50, 770); ax.set_aspect("equal"); ax.axis("off")
ax.set_title("f_i 내부 5×56 미세 직사각형", fontsize=10)

# 중: l vs f_l vs f_f_l (꼬리 누락 + 702 vs 697)
ax = axes[1]
ax.axhline(697, color="#2563EB", lw=0.9, ls="--", label="단독 l/b/h/k 높이 (697)")
ax.axhline(702, color="#E11D48", lw=0.9, ls=":", label="f_l / f_f_l 높이 (702)")
ax.axhline(0, color="#94A3B8", lw=0.7)
draw_glyph(ax, f133, "l", 0, 0, 1.0, fc="#1D4ED8")
draw_glyph(ax, f133, "f_l", 420, 0, 1.0, fc="#111")
draw_glyph(ax, f133, "f_f_l", 1120, 0, 1.0, fc="#111")
ax.add_patch(Rectangle((120, -25), 190, 90, fill=False, ec="#2563EB", lw=1.4))
ax.add_patch(Rectangle((835, -25), 160, 90, fill=False, ec="#E11D48", lw=1.4))
ax.add_patch(Rectangle((1865, -25), 160, 90, fill=False, ec="#E11D48", lw=1.4))
ax.text(150, -145, "단독 l\n꼬리 있음(y=-11)\n높이 697", ha="center", va="top", fontsize=8, color="#1D4ED8")
ax.text(720, -145, "합자 f_l\n꼬리 누락(y=0)\n높이 702 (+5)", ha="center", va="top", fontsize=8, color="#B91C1C")
ax.text(1580, -145, "합자 f_f_l\n꼬리 누락(y=0)\n높이 702 (+5)", ha="center", va="top", fontsize=8, color="#B91C1C")
ax.set_xlim(-40, 2100); ax.set_ylim(-380, 770); ax.set_aspect("equal"); ax.axis("off")
ax.set_title("l 꼬리 누락 및 높이 이탈(697 vs 702)", fontsize=10)

# 우: h vs f_h vs b vs f_b (697 vs 680)
ax = axes[2]
ax.axhline(697, color="#2563EB", lw=0.9, ls="--")
ax.axhline(680, color="#E11D48", lw=0.9, ls="-")
ax.axhline(0, color="#94A3B8", lw=0.7)
draw_glyph(ax, f133, "h", 0, 0, 1.0, fc="#1D4ED8")
draw_glyph(ax, f133, "f_h", 640, 0, 1.0, fc="#111")
ax.text(280, -120, "단독 h\n높이 697", ha="center", va="top", fontsize=8.5, color="#1D4ED8")
ax.text(1080, -120, "합자 f_h (f_b·f_k 동일)\n높이 680 (-17 UPM)", ha="center", va="top", fontsize=8.5, color="#B91C1C")
ax.annotate("697", xy=(50, 697), xytext=(-80, 725), fontsize=8, color="#1D4ED8")
ax.annotate("680 (-17)", xy=(1070, 680), xytext=(1200, 610), fontsize=8, color="#E11D48",
            arrowprops=dict(arrowstyle="->", color="#E11D48"))
ax.set_xlim(-100, 1650); ax.set_ylim(-320, 770); ax.set_aspect("equal"); ax.axis("off")
ax.set_title("합자 f_b·f_h·f_k 어센더 높이 낮음(680)", fontsize=10)

plt.tight_layout()
lib.save(str(OUT_DIR / "A-01.png"))

# ---------------------------------------------------------
# 2. A-03.png : 대문자 N 기둥 굵기 비교 (FnGuide vs Rotis vs Inter)
# ---------------------------------------------------------
fig, axes = plt.subplots(3, 1, figsize=(12, 6.2), dpi=160)
fig.suptitle("A-03: 대문자 N의 좌우 기둥 과도한 가늚 (H=129 대비 N=80, 62%) — 비교 서체 대조", fontsize=12, fontweight="bold")
items = [
    (f133, "FnGuide v1.33  |  H 기둥=129, N 좌우 기둥=80 (62%)", "#B91C1C"),
    (frotis, "Rotis Semi Sans Bold (capH=700 정규화)  |  H 기둥=112, N 좌우 기둥=92 (83%)", "#1E40AF"),
    (finter, "Inter Medium (capH=700 정규화)  |  H 기둥=107, N 좌우 기둥=108/104 (98%)", "#065F46"),
]
for ax, (fo, title, col) in zip(axes, items):
    sc = cap_scale(fo)
    fo.draw(ax, "ANNUAL FINANCIAL HNME", x0=0, y0=0, size=fo.upm*sc/1000.0*1000, color="#111")
    ax.set_title(title, loc="left", fontsize=9.5, color=col, fontweight="bold")
    ax.set_xlim(-100, 15500); ax.set_ylim(-120, 820); ax.set_aspect("equal"); ax.axis("off")
plt.tight_layout()
lib.save(str(OUT_DIR / "A-03.png"))

# ---------------------------------------------------------
# 3. A-04.png : 대문자 제목 커닝 편차 (FnGuide vs Avenir Next Demi)
# ---------------------------------------------------------
fig, axes = plt.subplots(2, 1, figsize=(13, 4.6), dpi=160)
fig.suptitle("A-04: 대문자 제목 비대각선 쌍(-55 잔존) 과밀 vs 대각선 쌍 편차 (FnGuide v1.33 vs Avenir Next Demi)", fontsize=11.5, fontweight="bold")
sample_uc = "WAVY LATTE TAVERN AVENUE   REPORT   ETF"
for ax, (fo, label) in zip(axes, [
    (f133, "FnGuide v1.33 — T-T:29 · T-E:31 · T-F:31 · L-A:34 · E-R:35 · E-P:35 · V-E:37  vs  O-R:135 · A-V:163"),
    (fav, "Avenir Next Demi (capH=700) — T-E:81 · T-F:81 · V-E:72 · E-R:122 · E-P:122 · N-U:148 (균일한 리듬)"),
]):
    sc = cap_scale(fo)
    fo.draw(ax, sample_uc, x0=0, y0=0, size=fo.upm*sc, color="#111")
    ax.set_title(label, loc="left", fontsize=9.5)
    ax.set_xlim(-100, 26500); ax.set_ylim(-120, 820); ax.set_aspect("equal"); ax.axis("off")
plt.tight_layout()
lib.save(str(OUT_DIR / "A-04.png"))

# ---------------------------------------------------------
# 4. A-05.png : 기호 비교 (® vs ™, …, ‰, ▲/▼)
# ---------------------------------------------------------
fig, axes = plt.subplots(2, 2, figsize=(13, 6.2), dpi=160)
fig.suptitle("A-05 / A-08 / A-12 / A-13: 보고서·상표 기호 치수 및 균형 비교", fontsize=12, fontweight="bold")

# 좌상: ® vs ™
ax = axes[0, 0]
ax.axhline(700, color="#94A3B8", lw=0.7, ls="--")
ax.axhline(383, color="#2563EB", lw=0.8, ls=":")
ax.axhline(150, color="#E11D48", lw=0.8, ls=":")
ax.axhline(0, color="#94A3B8", lw=0.7)
w_tm = f133.draw(ax, "FnGuide™  FnGuide®", 0, 0, 1000, "#111")
ax.text(w_tm/2, -160, "™ 높이 317 (y=383~700)  vs  ® 높이 560 (y=150~710, 1.77배)", ha="center", fontsize=8.5, color="#B91C1C")
ax.set_xlim(-100, w_tm + 200); ax.set_ylim(-260, 820); ax.set_aspect("equal"); ax.axis("off")
ax.set_title("A-05: ® 과대 크기 및 낮은 위치", fontsize=10)

# 우상: 말줄임표 … 비교
ax = axes[0, 1]
f133.draw(ax, "FnGuide…  (0.52)", 0, 420, 500, "#B91C1C")
fav.draw(ax, "Avenir…   (1.08)", 0, 0, fav.upm*cap_scale(fav)*0.5, "#1E40AF")
finter.draw(ax, "Inter…    (1.00)", 0, -420, finter.upm*cap_scale(finter)*0.5, "#065F46")
ax.set_xlim(-50, 5800); ax.set_ylim(-550, 880); ax.set_aspect("equal"); ax.axis("off")
ax.set_title("A-08: 말줄임표 … 점 간격/점폭 비율 (FnGuide 0.52 vs 1.00~1.08)", fontsize=10)

# 좌하: 퍼밀 ‰ vs %
ax = axes[1, 0]
f133.draw(ax, "3.2%   3.2‰", 0, 0, 1000, "#111")
ax.text(2800, -160, "‰ 폭=1300 (M 985 초과), 아래 두 원 간격 31 UPM", ha="center", fontsize=8.5, color="#B91C1C")
ax.set_xlim(-100, 6200); ax.set_ylim(-240, 780); ax.set_aspect("equal"); ax.axis("off")
ax.set_title("A-13: 퍼밀 ‰ 과대 폭·밀집", fontsize=10)

# 우하: ▲ / ▼ 높이 및 간격
ax = axes[1, 1]
ax.axhline(327, color="#2563EB", lw=0.8, ls="--")
ax.axhline(299, color="#E11D48", lw=0.8, ls=":")
f133.draw(ax, "▲1,200   ▼4,500   ▲500", 0, 0, 1000, "#111")
ax.text(5400, -160, "숫자 중심 y=327(파랑) vs ▲▼ 중심 y=299(빨강) | 간격: ▲500(111) vs ▼4,500(270)", ha="center", fontsize=8.5, color="#B91C1C")
ax.set_xlim(-100, 11200); ax.set_ylim(-240, 780); ax.set_aspect("equal"); ax.axis("off")
ax.set_title("A-12: 등락 삼각형 중심 높이 낮음 및 숫자 간격 편차", fontsize=10)

plt.tight_layout()
lib.save(str(OUT_DIR / "A-05.png"))

# ---------------------------------------------------------
# 5. A-06.png : 충돌 직전 초협소 쌍 & f/f_f 뒤 과다 틈
# ---------------------------------------------------------
fig, axes = plt.subplots(2, 4, figsize=(14, 5.2), dpi=160)
fig.suptitle("A-06 / A-09 / A-10: 초협소 쌍(6~24 UPM) 및 f/f_f 뒤 과다 틈(156~159 UPM)", fontsize=12, fontweight="bold")
cases = [
    ("fifty", "f_t-y = 6.0 UPM", "#B91C1C"),
    ("quick", "q-u = 9.0 UPM", "#B91C1C"),
    ("FnSpectrum", "r-u = 14.0 UPM", "#B91C1C"),
    ("stuff", "t-u = 18.0 UPM", "#B91C1C"),
    ("QuantiWise", "t-i = 22.0 UPM", "#C2410C"),
    ("CryptoGuide", "y-p = 23.3 / r-y = 27.0", "#C2410C"),
    ("WiseReport", "r-t = 24.0 / e-R = 148", "#C2410C"),
    ("coffee", "f_f-e = 159.4 UPM (틈)", "#1D4ED8"),
]
for ax, (word, sub, col) in zip(axes.flat, cases):
    w = f133.draw(ax, word, 0, 0, 1000, "#111")
    ax.set_title(f"{word}\n{sub}", fontsize=9, color=col, fontweight="bold")
    ax.set_xlim(-120, w + 150); ax.set_ylim(-260, 800); ax.set_aspect("equal"); ax.axis("off")
plt.tight_layout()
lib.save(str(OUT_DIR / "A-06.png"))

# ---------------------------------------------------------
# 6. A-07.png : FnIndex / WiseIndex 분리감 & I/l 혼동 + FnAPI / PFGuide
# ---------------------------------------------------------
fig, axes = plt.subplots(2, 2, figsize=(13, 5.4), dpi=160)
fig.suptitle("A-07 / A-17: FnIndex·WiseIndex(I 앞 149~175 UPM 분리 및 l 혼동) · 대문자 약어 로고(FnAPI·PFGuide)", fontsize=11.5, fontweight="bold")

ax = axes[0, 0]
w1 = f133.draw(ax, "FnIndex", 0, 0, 1000, "#45B792")
w1b = f133.draw(ax, "Fnlndex", w1 + 500, 0, 1000, "#64748B")
ax.text(w1/2, -160, "대문자 I (n-I = 175 UPM)", ha="center", fontsize=8.5, color="#0F766E")
ax.text(w1 + 500 + w1b/2, -160, "소문자 l (비교용)", ha="center", fontsize=8.5, color="#475569")
ax.set_title("FnIndex (대문자 I) vs Fnlndex (소문자 l) 비교", fontsize=9.5)
ax.set_xlim(-100, w1 + 500 + w1b + 150); ax.set_ylim(-260, 800); ax.set_aspect("equal"); ax.axis("off")

ax = axes[0, 1]
w2 = f133.draw(ax, "WiseIndex", 0, 0, 1000, "#45B792")
ax.set_title("WiseIndex (e-I = 149 UPM — e와 I 사이 틈)", fontsize=9.5)
ax.set_xlim(-100, w2 + 200); ax.set_ylim(-150, 800); ax.set_aspect("equal"); ax.axis("off")

ax = axes[1, 0]
w3 = f133.draw(ax, "FnAPI   PFGuide", 0, 0, 1000, "#2457C5")
ax.set_title("FnAPI (A-P 상단 틈 / P-I 하단 틈) · PFGuide (P-F 112 vs F-G 59)", fontsize=9.5)
ax.set_xlim(-100, w3 + 200); ax.set_ylim(-150, 800); ax.set_aspect("equal"); ax.axis("off")

ax = axes[1, 1]
w4 = f133.draw(ax, "FnGuide.com   CompanyWise", 0, 0, 1000, "#B9023D")
ax.set_title("FnGuide.com (e-. 69 vs .-c 116) · CompanyWise (y-W 147)", fontsize=9.5)
ax.set_xlim(-100, w4 + 200); ax.set_ylim(-250, 800); ax.set_aspect("equal"); ax.axis("off")

plt.tight_layout()
lib.save(str(OUT_DIR / "A-07.png"))

# ---------------------------------------------------------
# 7. A-11.png : tnum 고정폭 숫자 여백 편차 (44,444 vs 1,110,111)
# ---------------------------------------------------------
fig, axes = plt.subplots(2, 1, figsize=(11, 4.8), dpi=160)
fig.suptitle("A-11: 고정폭 숫자(tnum, 폭 600) 내부 여백 편차 — 4(L17/R14) 협소 vs 1(L90/R90) 광폭", fontsize=11.5, fontweight="bold")
for ax, (fo, title, col) in zip(axes, [
    (f133, "FnGuide v1.33 (tnum 폭 600) — 4-4 간격 31 UPM  vs  1-1 간격 180 UPM (5.8배 차이)", "#B91C1C"),
    (finter, "Inter Medium (tnum capH=700 정규화 폭 622) — 4-4 간격 89  vs  1-1 간격 178 (2.0배)", "#065F46"),
]):
    sc = cap_scale(fo)
    # 44444 와 1110111 나란히
    txt = "44,444   1,110,111"
    sh, _ = fo.shape(txt, {"kern": True, "tnum": True})
    # 각 글리프 셀 경계선 표시
    for g, gx, gy in sh:
        adv = fo.tt["hmtx"][g][0]
        if g not in ("space", "comma"):
            ax.add_patch(Rectangle((gx*sc, -40), adv*sc, 730, fill=False, ec="#CBD5E1", lw=0.8, ls="--"))
    fo.draw(ax, txt, 0, 0, fo.upm*sc, "#111", features={"kern": True, "tnum": True})
    ax.set_title(title, loc="left", fontsize=9.5, color=col, fontweight="bold")
    ax.set_xlim(-100, 10500); ax.set_ylim(-140, 780); ax.set_aspect("equal"); ax.axis("off")
plt.tight_layout()
lib.save(str(OUT_DIR / "A-11.png"))

# ---------------------------------------------------------
# 8. A-14.png : 사업 색 반전(Index #45B792 등) + 얇은 가로획(E, L, e, a)
# ---------------------------------------------------------
fig, axes = plt.subplots(2, 2, figsize=(13, 5.2), dpi=160)
fig.suptitle("A-14 / A-15: 사업 색 반전(Index 대비율 2.49:1)과 얇은 가로획(55~65 UPM) · E/L 세리프 이음", fontsize=11.5, fontweight="bold")

bars = [
    ("#45B792", "Index #45B792 (대비 2.49:1) — FnIndex WiseIndex CryptoGuide"),
    ("#B9023D", "FnRed #B9023D (대비 6.69:1) — FnGuide.com DataGuide"),
    ("#0C3178", "Fund #0C3178 (대비 12.17:1) — FundGuide PFGuide FnARES"),
]
ax = axes[0, 0]
for i, (bg, txt) in enumerate(bars):
    y = (2 - i) * 1.15
    ax.add_patch(Rectangle((0, y), 10, 0.95, fc=bg, ec="none"))
    ax.text(0.25, y + 0.47, txt, color="white", fontsize=9, va="center")
ax.set_xlim(0, 10); ax.set_ylim(-0.1, 3.5); ax.axis("off")
ax.set_title("사업 색 바탕 흰 글자 명도 대비율 비교 (Index만 3.0:1 미만)", fontsize=9.5)

# 우상: 실제 폰트로 Index 반전 렌더링
ax = axes[0, 1]
ax.add_patch(Rectangle((-200, -250), 9500, 1200, fc="#45B792", ec="none"))
f133.draw(ax, "CryptoGuide  FnIndex", 0, 50, 900, "#FFFFFF")
ax.set_xlim(-200, 9300); ax.set_ylim(-250, 950); ax.set_aspect("equal"); ax.axis("off")
ax.set_title("Index 바탕 흰 글자 실제 조판 (e·a·o 가로획 55~60 UPM)", fontsize=9.5)

# 좌하: E, L 가로획(63 UPM) + 세리프 이음 확대
ax = axes[1, 0]
draw_glyph(ax, f133, "E", 0, 0, 1.0, fc="#111")
draw_glyph(ax, f133, "L", 720, 0, 1.0, fc="#111")
ax.add_patch(Rectangle((150, -15), 450, 95, fill=False, ec="#E11D48", lw=1.4))
ax.add_patch(Rectangle((870, -15), 450, 95, fill=False, ec="#E11D48", lw=1.4))
ax.text(650, -110, "가로획 63 UPM (기둥 129의 49%) → 16px에서 1.0px", ha="center", fontsize=8.5, color="#B91C1C")
ax.set_xlim(-60, 1420); ax.set_ylim(-160, 760); ax.set_aspect("equal"); ax.axis("off")
ax.set_title("A-15: E·L 아래 가로획(63)과 끝 세리프 이음", fontsize=9.5)

# 우하: B 허리 & e 가로획(56/60)
ax = axes[1, 1]
draw_glyph(ax, f133, "B", 0, 0, 1.0, fc="#111")
draw_glyph(ax, f133, "e", 820, 0, 1.0, fc="#111")
ax.text(680, -110, "B 상하 가로획 59~61 UPM | e 위 56 · 가운데 60 UPM (16px에서 0.90px)", ha="center", fontsize=8.5, color="#B91C1C")
ax.set_xlim(-60, 1420); ax.set_ylim(-160, 760); ax.set_aspect("equal"); ax.axis("off")
ax.set_title("B 상하·허리 및 e 가는 가로획(56~60 UPM)", fontsize=9.5)

plt.tight_layout()
lib.save(str(OUT_DIR / "A-14.png"))

# ---------------------------------------------------------
# 9. A-S5.png : 3차 범위 밖 5묶음 윤곽·노드 정밀 확대
# ---------------------------------------------------------
fig, axes = plt.subplots(2, 3, figsize=(14, 7.6), dpi=160)
fig.suptitle("3차 범위 밖 5묶음 윤곽·노드 정밀 검증 (빨간 점 = 윤곽 꼭지점)", fontsize=12, fontweight="bold")

targets = [
    ("G", "① G 아래 모서리\n바닥 평면 22 UPM + 우하단 7.9° 꺾임", (280, 680, -40, 220)),
    ("z", "② 사선 끝 / z 다각형 근사\n짧은 직선 조각 25개 연속 (3.6~18.4 UPM)", (-10, 500, -30, 520)),
    ("X", "② X 왼쪽 위 곡선 다각형 근사\n짧은 직선 조각 13개 연속 (5.8~19.1 UPM)", (10, 320, 520, 720)),
    ("five", "③ 5 의 짧은 사선\n(163,279)→(165,281) 2.8 UPM (실제 미미)", (20, 300, 0, 360)),
    ("ampersand", "④ & 몸통 직선 조각\n곡선 구간 다각형 선분 수십 개 연속", (10, 760, -30, 680)),
    ("asciitilde", "⑤ ~ (및 @·괄호) 꺾임\n~ 중앙 9.6°~15.3° 꺾임 + 짧은 직선 조각", (20, 610, 160, 440)),
]
for ax, (gname, title, (x0, x1, y0, y1)) in zip(axes.flat, targets):
    draw_glyph(ax, f133, gname, 0, 0, 1.0, fc="#E2E8F0", ec="#111", lw=1.2)
    draw_nodes(ax, f133, gname, 0, 0, 1.0, color="#E11D48", ms=2.6)
    ax.set_xlim(x0, x1); ax.set_ylim(y0, y1); ax.set_aspect("equal"); ax.axis("off")
    ax.set_title(title, fontsize=9, fontweight="bold")

plt.tight_layout()
lib.save(str(OUT_DIR / "A-S5.png"))

print("ALL 9 FIGURES SAVED SUCCESSFULLY.")

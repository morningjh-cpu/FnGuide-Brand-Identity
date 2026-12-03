"""폰트 업데이트 화면의 v1.34 그림: 실제 v1.33·v1.34 서체 파일로 위(이전)·아래(v1.34)
실행: py scripts/font_critique/site_v134_figs.py → out/font-critique/img/update/v134-*.png
"""
import matplotlib; matplotlib.use("Agg")
import site_v133_figs as S
import lib

S.A = lib.F(lib.ROOT + "out/font-update/v1.33/fonts/FnGuideLogotype-Regular.otf")
S.B = lib.F(lib.ROOT + "out/font-update/v1.34/fonts/FnGuideLogotype-Regular.otf")
_pair = S.pair


def pair(name, text, lines=()):
    import matplotlib.pyplot as plt
    W = max(S.B.shape(text)[1], S.A.shape(text)[1]) / 1000 + 0.3
    fig, axs = plt.subplots(2, 1, figsize=(1.0 * W, 2.3), dpi=110)
    for ax, (f, lab) in zip(axs, ((S.A, "v1.33"), (S.B, "v1.34"))):
        w = f.draw(ax, text, 0, 0, 1.0, color=S.INK)
        for y in lines: ax.plot([0, w], [y, y], color=S.BLUE, lw=0.6)
        ax.set_xlim(-0.05, W); ax.set_ylim(-0.25, 0.8); ax.set_aspect("equal"); ax.axis("off")
        ax.set_title(lab, loc="left", fontsize=10, color=S.GRAY)
    lib.save(S.OUT + name)


if __name__ == "__main__":
    pair("v134-liga.png", "staff coffee fifty flow LATTE")
    pair("v134-logos.png", "PFGuide FnARES FnAPI QuantiWise")
    pair("v134-symbols.png", "3.2‰ FnGuide® wait… ▲12 23.5°C")
    pair("v134-amp.png", "R&D Xz")

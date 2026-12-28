"""폰트 업데이트 화면의 v1.35 그림: 실제 v1.34·v1.35 서체 파일로 위(이전)·아래(v1.35)
실행: py scripts/font_critique/site_v135_figs.py → out/font-critique/img/update/v135-*.png
"""
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
import site_v133_figs as S
import lib

A = lib.F(lib.ROOT + "out/font-update/v1.34/fonts/FnGuideLogotype-Regular.otf")
B = lib.F(lib.ROOT + "out/font-update/v1.35/fonts/FnGuideLogotype-Regular.otf")


def pair(name, text):
    W = max(B.shape(text)[1], A.shape(text)[1]) / 1000 + 0.3
    fig, axs = plt.subplots(2, 1, figsize=(1.0 * W, 2.3), dpi=110)
    for ax, (f, lab) in zip(axs, ((A, "v1.34"), (B, "v1.35"))):
        f.draw(ax, text, 0, 0, 1.0, color=S.INK)
        ax.set_xlim(-0.05, W); ax.set_ylim(-0.25, 0.8); ax.set_aspect("equal"); ax.axis("off")
        ax.set_title(lab, loc="left", fontsize=10, color=S.GRAY)
    lib.save(S.OUT + name)


if __name__ == "__main__":
    pair("v135-one.png", "H1 2011 KOSPI 100 11.7%")
    pair("v135-flags.png", "Quality Fifty Survey Liquid")
    pair("v135-caps.png", "TAXI MAXIMUM XK YIELD YK")

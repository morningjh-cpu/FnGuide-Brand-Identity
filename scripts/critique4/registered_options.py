"""® 크기 선택지 그림 (™ 와 함께) → out/font-update/v1.34-preview/registered.html, docs/critique4/img/S-14-선택지.png
실행: py scripts/critique4/registered_options.py
"""
import sys, subprocess
from pathlib import Path as P
ROOT = P(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(ROOT / "scripts/font_critique"))
from lib import F
import v134_edits as E
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
A = F(str(ROOT / "out/font-update/v1.33/fonts/FnGuideLogotype-Regular.otf"))
r = RecordingPen(); A.gs["registered"].draw(r); base = E.from_rec(r.value)
OPTS = [("v1.33 — 지름 560", None), ("A — 지름 470", (470, 62)), ("B — 지름 430", (430, 60)), ("C — 지름 400", (400, 58))]

def text_d(t, x0):
    gl, adv = A.shape(t); pen = SVGPathPen(None)
    for g, gx, gy in gl: A.gs[g].draw(TransformPen(pen, (1, 0, 0, -1, x0 + gx, 0)))
    return pen.getCommands(), adv

def cs_d(cs, x0):
    pen = SVGPathPen(None); tp = TransformPen(pen, (1, 0, 0, -1, x0, 0))
    for c in cs:
        for o, pts in c: getattr(tp, o)(*pts)
        tp.closePath()
    return pen.getCommands()

rows = ""
for name, opt in OPTS:
    cs = base if opt is None else E.registered(base, *opt)
    b = E.bbox(cs); cs = E.mapc(cs, lambda x, y: (x - b[0] + 40, y))
    d1, w = text_d("FnGuide™ FnGuide", 0); d2 = cs_d(cs, w); W = w + E.bbox(cs)[2] + 60
    for px in (96, 32):
        rows += f'<div class="r"><span>{name if px == 96 else ""}</span><svg height="{px * 1.05}" viewBox="0 -800 {W} 1050"><path d="{d1} {d2}"/></svg></div>'
html = (f'<!doctype html><meta charset=utf-8><style>body{{margin:30px;font:14px "Malgun Gothic"}}.r{{display:flex;align-items:center;gap:16px}}'
        f'.r span{{width:160px;text-align:right;color:#555}}path{{fill:#111}}</style><h3>® 크기 선택지 (™ 와 함께, 96px·32px)</h3>{rows}')
out = ROOT / "out/font-update/v1.34-preview/registered.html"; out.write_text(html, encoding="utf-8")
subprocess.run(["C:/Program Files/Google/Chrome/Application/chrome.exe", "--headless", "--disable-gpu", "--hide-scrollbars",
                f"--screenshot={ROOT / 'docs/critique4/img/S-14-선택지.png'}", "--window-size=1400,820", out.as_uri()], capture_output=True)
print(out.relative_to(ROOT))

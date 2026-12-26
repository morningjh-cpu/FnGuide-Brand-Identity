"""5차 종합용 지금 ↔ 고친 모습 비교 (서체 파일은 바꾸지 않고 글자 자리만 옮겨 그린다).
실행: py -B scripts/critique5/make_preview.py → docs/critique5/sample/종합/
"""
import threading
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from http.server import ThreadingHTTPServer

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.recordingPen import DecomposingRecordingPen

from make_samples import OUT, ROOT, Quiet, cap, shoot
from measure import V, Font

F = Font(V)
CM = F.tt.getBestCmap()


def glyph(g, thin):
    pen = DecomposingRecordingPen(F.gs); F.gs[g].draw(pen)
    out = SVGPathPen(None)
    for op, a in pen.value:  # 숫자 1: 기둥 오른쪽(x>300)을 10 당겨 139 → 129
        getattr(out, op)(*[(x - 10 if thin and x > 300 else x, y) for x, y in a])
    return out.getCommands()


def svg(text, size, fix=None, thin=False, color="#111"):
    b = hb.Buffer(); b.add_str(text); b.guess_segment_properties(); hb.shape(F.hb, b, {"kern": True, "liga": True})
    x, body = 0, ""
    info = list(zip(b.glyph_infos, b.glyph_positions))
    for n, (i, p) in enumerate(info):
        g = F.order[i.codepoint]; t = thin and g == CM[ord("1")]
        body += f'<path transform="translate({x + p.x_offset} 0)" d="{glyph(g, t)}"/>'
        nxt = info[n + 1][0] if n + 1 < len(info) else None
        pair = text[nxt.cluster - 1] + text[nxt.cluster] if nxt else ""
        x += p.x_advance - (10 if t else 0) + (fix or {}).get(pair, 0)
    k = size / 1000
    return (f'<svg width="{x*k:.1f}" height="{1000*k:.1f}" viewBox="0 -760 {x} 1000" fill="{color}" style="display:block;overflow:visible">'
            f'<g transform="scale(1 -1)">{body}</g></svg>')


def block(title, words, sizes, fix=None, thin=False, dark=False):
    h = cap(title) + '<div style="display:grid;grid-template-columns:44px 1fr;align-items:center;row-gap:4px">'
    for s in sizes:
        for name, f, t in (("지금", None, False), ("고침", fix, thin)):
            h += f'<div class="cap" style="margin:0">{name}</div>{svg(words, s, f, t)}'
    if dark:
        for name, f in (("지금", None), ("고침", fix)):
            h += f'<div class="cap" style="margin:0">{name}</div><div style="background:#0C3178;padding:6px 14px;justify-self:start">{svg(words, 56, f, color="#fff")}</div>'
    return h + "</div>"


T = dict.fromkeys(["ty", "qu", "rv"], 15)
XY = {"XI": 20, "XK": 20, "YI": 15, "YK": 15}
PAGES = [
    ("종합/1-깃발", block("t–y · q–u · r–v  +15", "Fifty Equity Liquidity Service Curve", (36, 72, 120), T)
     + block("X·Y 뒤 I·K 를 H·E 와 같은 간격으로 (X +20, Y +15)", "FIXED AXIS YIELD FXI NYK XK", (36, 72, 120), XY)),
    ("종합/2-갈린것", block("d–G  +30", "FundGuide DataGuide FnGuide", (34, 72, 120), {"dG": 30}, dark=True)
     + block("F–O·C·Q  +45", "PLATFORM FORECAST FC FQ", (36, 72, 120), dict.fromkeys(["FO", "FC", "FQ"], 45))),
    ("종합/3-갈린것", block("r–u  +10", "FnSpectrum truly", (34, 72, 120), {"ru": 10}, dark=True)
     + block("숫자 1 기둥 139 → 129", "H1 2011 11.7% KOSPI 100", (36, 72, 120, 240), thin=True)),
]

if __name__ == "__main__":
    (OUT / "종합").mkdir(parents=True, exist_ok=True)
    srv = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    # 그림에 글자 요소가 없어 서체가 안 불려 오므로, 확인용으로 보이지 않는 한 글자를 넣는다
    with ThreadPoolExecutor(3) as ex:
        for r in ex.map(partial(shoot, srv.server_port), [(n, 2300, b + '<span style="color:#fff">A</span>') for n, b in PAGES]):
            print(r)
    srv.shutdown()

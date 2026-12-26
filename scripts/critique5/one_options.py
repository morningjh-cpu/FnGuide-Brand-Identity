"""T-04 숫자 1 받침 너비 선택지 (기둥 139→129 를 기준 100% 로, 받침만 95·90·85%).
실행: py -B scripts/critique5/one_options.py → out/font-update/v1.35-preview/one-base.html (+png)
서체 파일은 바꾸지 않는다. 글자를 윤곽 그림으로 넣어 HTML 을 바로 열어도 보인다.
"""
import shutil
import sys
import threading
from functools import partial
from http.server import ThreadingHTTPServer

import uharfbuzz as hb
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.svgPathPen import SVGPathPen

import make_samples as MS
from measure import V, Font

F = Font(V)
ONE = "one"
L, R, THIN = 168, 307, 10          # 기둥 왼쪽·오른쪽, 가늘게 할 양
BASE = 420 - THIN                  # 기준 받침 너비(27~437)


def one_ops(pct):
    """pct=None 이면 v1.34 그대로. 돌려줌: (윤곽 명령, 글자 폭, 받침 너비)"""
    pen = DecomposingRecordingPen(F.gs); F.gs[ONE].draw(pen)
    if pct is None: return pen.value, F.tt["hmtx"][ONE][0], 420
    W = round(BASE * pct / 100); k = (W - (R - L - THIN)) / (BASE - (R - L - THIN))
    def mv(x, y):
        if x > 300: x -= THIN
        if y < 138:                                  # 받침: 기둥 바깥으로 나온 부분만 비례해 줄임
            if x < L: x = L - (L - x) * k
            elif x > R - THIN: x = (R - THIN) + (x - (R - THIN)) * k
        return x, y
    ops = [(o, tuple(mv(*p) for p in a)) for o, a in pen.value]
    xs = [p[0] for _, a in ops for p in a]
    dx = 27 - min(xs)                                # 좌우 여백은 27 그대로
    ops = [(o, tuple((round(x + dx), y) for x, y in a)) for o, a in ops]
    return ops, round(max(xs) + dx) + 27, W


def svg(text, size, pct, color="#111"):
    ops1, adv1, _ = one_ops(pct)
    b = hb.Buffer(); b.add_str(text); b.guess_segment_properties(); hb.shape(F.hb, b, {"kern": True, "liga": True})
    x, body, old = 0, "", F.tt["hmtx"][ONE][0]
    for i, p in zip(b.glyph_infos, b.glyph_positions):
        g = F.order[i.codepoint]; out = SVGPathPen(None)
        if g == ONE:
            for o, a in ops1: getattr(out, o)(*a)
        else: F.gs[g].draw(out)
        body += f'<path transform="translate({x} 0)" d="{out.getCommands()}"/>'
        x += p.x_advance + (adv1 - old if g == ONE else 0)
    k = size / 1000
    return (f'<svg width="{x*k:.1f}" height="{900*k:.1f}" viewBox="0 -740 {x} 900" fill="{color}" role="img" aria-label="{text}">'
            f'<g transform="scale(1 -1)">{body}</g></svg>')


OPTS = [(None, "지금 v1.34", "기둥 139"), (100, "수정 기준 100%", "기둥 129"), (95, "95%", "기둥 129"), (90, "90%", "기둥 129"), (85, "85%", "기둥 129")]


def page():
    big = "".join(f'<div class="c"><b>{n}</b><small>{s} · 받침 {one_ops(p)[2]}</small>{svg("1", 380, p)}</div>' for p, n, s in OPTS)
    h = f'<h1>숫자 1 받침 너비 비교</h1><p>기둥을 139 → 129 로 줄인 것이 기준(100%)입니다. 95 · 90 · 85%는 받침 너비만 줄였고 기둥 · 높이 · 받침 끝 두께는 같습니다.</p><div class="big">{big}</div>'
    for text, size in (("H1 2011 11.7%", 150), ("KOSPI 100 Top 10 1Q21", 96), ("FnGuide 2011 H1 REPORT 11.7% KOSPI 100", 48)):
        h += f'<h2>{size}px</h2><div class="rows">' + "".join(f'<span>{n}</span><div>{svg(text, size, p)}</div>' for p, n, _ in OPTS) + "</div>"
    return ('<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>숫자 1 받침 너비 비교</title><style>'
            'body{margin:0;padding:48px;color:#111;font-family:Pretendard,"Malgun Gothic",sans-serif;word-break:keep-all}h1{font-size:28px;margin:0 0 8px}p{color:#555;margin:0 0 28px}'
            'h2{font-size:16px;color:#555;margin:44px 0 12px}.big{display:grid;grid-template-columns:repeat(5,1fr);gap:16px}.c{border:1px solid #e3e3e3;padding:16px;text-align:center}'
            '.c b,.c small{display:block}.c small{color:#666;margin:4px 0 12px}.c svg{max-width:100%}.rows{display:grid;grid-template-columns:120px 1fr;align-items:center;row-gap:10px}'
            '.rows span{font-size:14px;color:#555}svg{display:block;margin:auto}.rows svg{margin:0;max-width:100%}</style></head><body>' + h + "</body></html>")


if __name__ == "__main__":
    out = MS.ROOT / "out/font-update/v1.35-preview/one-base.html"
    out.write_text(page(), encoding="utf-8", newline="\n")
    for p, n, _ in OPTS: print(n, "폭", one_ops(p)[1], "받침", one_ops(p)[2])
    srv = ThreadingHTTPServer(("127.0.0.1", 0), partial(MS.Quiet, directory=str(MS.ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    pg = MS.orca("tab", "create", "--url", f"http://127.0.0.1:{srv.server_port}/out/font-update/v1.35-preview/one-base.html")["browserPageId"]
    try:
        MS.orca("viewport", "--page", pg, "--width", "1400", "--height", "1000", "--scale", "1")
        shutil.copyfile(MS.orca("full-screenshot", "--page", pg)["path"], out.with_suffix(".png"))
    finally:
        MS.orca("tab", "close", "--page", pg); srv.shutdown()

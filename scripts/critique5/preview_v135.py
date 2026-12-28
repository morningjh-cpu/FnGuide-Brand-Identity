"""v1.34 ↔ v1.35 전후 비교 → out/font-update/v1.35-preview/index.html (+png)
실행: py -B scripts/critique5/preview_v135.py
"""
import base64
import json
import shutil
import threading
import time
from functools import partial
from http.server import ThreadingHTTPServer

import make_samples as MS

OUT = MS.ROOT / "out/font-update/v1.35-preview/index.html"
TF = "font-feature-settings:'tnum' 1,'kern' 1"
ROWS = [
    ("T-04 숫자 1", "기둥 139 → 129, 받침 너비는 90%", [(300, "1", ""), (140, "H1 2011 11.7%", ""), (84, "KOSPI 100 Top 10 1Q21", "")]),
    ("T-04 표용 1 (숫자 폭을 똑같이 맞춘 모양)", "기둥 굵기만 맞춤, 폭과 받침은 그대로", [(72, "1,110,111", TF)]),
    ("T-01 붙어 보이던 소문자", "t–y · f–t–y · r–v · q–u 간격 +15", [(130, "Quality Fifty", ""), (130, "Survey Liquid", "")]),
    ("T-02 X·Y 뒤 I·K", "E·H 앞 간격과 같게", [(130, "XI XK YI YK", ""), (84, "TAXI MAXIMUM", "")]),
    ("T-03 X 바닥", "1단위 어긋난 점만 정리, 모양은 그대로", [(240, "X", "")]),
    ("제목", "전체 인상", [(72, "FnGuide 2011 H1 REPORT 11.7%", ""), (48, "Quarterly Equity Survey 2026 Top 10", "")]),
]


def font_data(v):
    # 파일 주소(file://)로 열면 다른 폴더의 폰트가 막히므로 페이지 안에 넣는다
    b = (MS.ROOT / f"out/font-update/{v}/fonts/FnGuideLogotype-Regular.woff2").read_bytes()
    return "data:font/woff2;base64," + base64.b64encode(b).decode()


def page():
    face = "".join(f'@font-face{{font-family:{n};src:url("{font_data(v)}") format("woff2")}}' for n, v in (("A", "v1.34"), ("B", "v1.35")))
    css = (face + 'body{margin:0;padding:48px;color:#111;font-family:Pretendard,"Malgun Gothic",sans-serif;word-break:keep-all}h1{font-size:28px;margin:0 0 8px}'
           'p{color:#555;margin:0}h2{font-size:20px;margin:56px 0 4px}.r{display:grid;grid-template-columns:72px 1fr;align-items:center;border-top:1px solid #e5e5e5}'
           '.r span{font-size:14px;color:#555}.g{margin-top:16px}.t{line-height:1.2;white-space:nowrap;font-kerning:normal}.A{font-family:A}.B{font-family:B}')
    h = "<h1>전용서체 v1.34 → v1.35</h1><p>5차 디자인 크리틱 T-01 ~ T-04 반영. 위가 v1.34, 아래가 v1.35 입니다.</p>"
    for t, d, items in ROWS:
        h += f"<h2>{t}</h2><p>{d}</p>"
        for size, text, st in items:
            h += '<div class="g">' + "".join(f'<div class="r"><span>{v}</span><div class="t {k}" style="font-size:{size}px;{st}">{text}</div></div>'
                                             for k, v in (("A", "v1.34"), ("B", "v1.35"))) + "</div>"
    return f'<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>v1.35 전후 비교</title><style>{css}</style></head><body>{h}</body></html>'


if __name__ == "__main__":
    OUT.write_text(page(), encoding="utf-8", newline="\n")
    srv = ThreadingHTTPServer(("127.0.0.1", 0), partial(MS.Quiet, directory=str(MS.ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    pg = MS.orca("tab", "create", "--url", f"http://127.0.0.1:{srv.server_port}/{OUT.relative_to(MS.ROOT).as_posix()}")["browserPageId"]
    try:
        MS.orca("viewport", "--page", pg, "--width", "1400", "--height", "1000", "--scale", "1")
        for _ in range(40):
            st = json.loads(MS.orca("eval", "--page", pg, "--expression", MS.READY)["result"])
            if st["s"] == "complete" and {"A:loaded", "B:loaded"} <= set(st["f"]): break
            time.sleep(0.25)
        else: raise RuntimeError(f"서체를 불러오지 못함 {st}")
        shutil.copyfile(MS.orca("full-screenshot", "--page", pg)["path"], OUT.with_suffix(".png"))
    finally:
        MS.orca("tab", "close", "--page", pg); srv.shutdown()

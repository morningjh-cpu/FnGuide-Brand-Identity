"""숫자 1 받침 너비 두 안을 이름을 가려(가·나) 비교하는 그림. 답은 세 AI가 끝난 뒤 종합에만 적는다.
실행: py -B scripts/critique5/one_blind.py → docs/critique5/sample/숫자1/
"""
import shutil
import threading
from functools import partial
from http.server import ThreadingHTTPServer
from urllib.parse import quote

import make_samples as MS
from one_options import svg

KEY = {"가": 90, "나": 95}
OUT = MS.OUT / "숫자1"
CSS = ('<!doctype html><html lang="ko"><meta charset="utf-8"><style>body{margin:0;padding:40px;color:#111;font-family:Pretendard,"Malgun Gothic",sans-serif}'
       'h2{font-size:15px;color:#666;margin:30px 0 10px}.r{display:grid;grid-template-columns:50px 1fr;align-items:center;row-gap:8px}'
       '.b{display:flex;gap:120px}svg{display:block;overflow:visible}.d{background:#0C3178;color:#fff;padding:16px}</style>')


def rows(text, size, order, dark=False):
    c = "#fff" if dark else "#111"
    return (f'<h2>{size}px</h2><div class="r{" d" if dark else ""}">'
            + "".join(f"<b>{o}</b>{svg(text, size, KEY[o], c)}" for o in order) + "</div>")


PAGES = {
    "1-크게": '<div class="b">' + "".join(f"<div><b>{o}</b>{svg('1', 800, KEY[o])}</div>" for o in "가나") + "</div>",
    "2-숫자와-함께": rows("0123456789", 190, "나가") + rows("111 121 101 171 141", 130, "가나") + rows("HI1Il EF1T", 170, "나가"),
    "3-제목": rows("H1 2011 11.7%", 150, "가나") + rows("KOSPI 100 Top 10 1Q21", 96, "나가")
            + rows("FnGuide 2011 H1 REPORT 11.7%", 72, "가나") + rows("Annual Report 2011 Top 10 KOSPI 100", 36, "나가")
            + rows("KOSPI 100 Top 10 2011", 72, "가나", True),
}

if __name__ == "__main__":
    srv = ThreadingHTTPServer(("127.0.0.1", 0), partial(MS.Quiet, directory=str(MS.ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    for n, body in PAGES.items():
        f = OUT / f"{n}.html"; f.write_text(CSS + body, encoding="utf-8", newline="\n")
        pg = MS.orca("tab", "create", "--url", f"http://127.0.0.1:{srv.server_port}/" + quote(f.relative_to(MS.ROOT).as_posix()))["browserPageId"]
        try:
            MS.orca("viewport", "--page", pg, "--width", "1400", "--height", "900", "--scale", "1")
            shutil.copyfile(MS.orca("full-screenshot", "--page", pg)["path"], f.with_suffix(".png"))
        finally:
            MS.orca("tab", "close", "--page", pg)
    srv.shutdown()

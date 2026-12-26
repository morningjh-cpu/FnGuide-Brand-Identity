"""5차 크리틱 3단계(서로 확인)용 그림. 항목마다 실제 쓰는 크기로 v1.34 만 그린다.
실행: py scripts/critique5/make_check.py → docs/critique5/sample/확인/
"""
import threading
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from http.server import ThreadingHTTPServer

from make_samples import OUT, ROOT, Quiet, cap, line, shoot

ITEMS = {
    1: ("PLATFORM FORECAST FOCUS FQ", 0), 2: ("FundGuide DataGuide CompanyGuide FnGuide", 1),
    3: ("Fifty Equity Quality Volatility", 0), 4: ("quarters Liquidity Frequency", 0),
    5: ("FnSpectrum truly Spectrum", 1), 6: ("Service Curve Survey", 0),
    7: ("FIXED AXIS YIELD VISION FXI VIX WIKI", 0), 8: ("H1 2011 11.7% KOSPI 100", 0),
    9: ("FnAI FnAl FnAPI FnIndex WiseIndex", 1), 11: ("Monitor London Corona", 1), 12: ("REPORT FnARES RESEARCH", 1),
}


def body(ids):
    b = ""
    for i in ids:
        text, logo = ITEMS[i]
        b += cap(f"Q{i:02d} — " + ("24 · 36 · 56 · 120px, 24px 와 56px 은 색 바탕도" if logo else "36 · 72 · 120px"))
        for s in ((24, 36, 56, 120) if logo else (36, 72, 120)):
            b += line(text, s)
            if logo and s in (24, 56):
                b += f'<div style="background:#0C3178;color:#fff;padding:8px 14px;margin:6px 0;display:table">{line(text, s)}</div>'
    return b


if __name__ == "__main__":
    (OUT / "확인").mkdir(parents=True, exist_ok=True)
    srv = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    jobs = [("확인/Q01-Q04", 2700, body([1, 2, 3, 4])), ("확인/Q05-Q08", 2700, body([5, 6, 7, 8])), ("확인/Q09-Q12", 2700, body([9, 11, 12]))]
    with ThreadPoolExecutor(3) as ex:
        for r in ex.map(partial(shoot, srv.server_port), jobs):
            print(r)
    srv.shutdown()

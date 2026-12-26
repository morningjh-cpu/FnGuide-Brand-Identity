"""안티그라비티 5차 크리틱 근거 그림 생성 (docs/critique5/img/A-01.png ~ A-07.png)"""
import json, os, shutil, subprocess, threading, time
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import quote
from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parent.parent.parent.parent
HTML_DIR = ROOT / "docs/critique5/antigravity/html"
IMG_DIR = ROOT / "docs/critique5/img"
ORCA = os.environ.get("ORCA_CLI_COMMAND", "orca")

V134_REL = "../../../../out/font-update/v1.34/fonts/FnGuideLogotype-Regular.otf"


def orca(*args):
    r = subprocess.run([ORCA, "browser", *args, "--json"], capture_output=True, timeout=40)
    d = json.loads(r.stdout.decode("utf-8") or "{}")
    if not d.get("ok"):
        raise RuntimeError(f"orca {args[0]} failed: {d.get('error') or r.stderr.decode('utf-8','replace')}")
    return d["result"]


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


READY = "JSON.stringify({s:document.readyState,f:[...document.fonts].map(x=>x.family+':'+x.status)})"


BASE_CSS = f'''
@font-face{{font-family:Fn;src:url("{V134_REL}")}}
body{{margin:0;padding:28px 32px;background:#fff;color:#111;font-family:Fn;font-kerning:normal;font-feature-settings:"kern" 1,"liga" 1}}
.hd{{font:700 15px/1.4 Pretendard,"Malgun Gothic",sans-serif;color:#111;margin:0 0 4px}}
.sub{{font:13px/1.5 Pretendard,"Malgun Gothic",sans-serif;color:#555;margin:0 0 18px}}
.row{{line-height:1.18;white-space:nowrap;margin:8px 0}}
.lbl{{font:12px/1 Pretendard,"Malgun Gothic",sans-serif;color:#888;display:inline-block;width:54px;vertical-align:middle}}
.dark{{background:#0C3178;color:#fff;padding:10px 16px;display:inline-block;margin:6px 8px 6px 0}}
.mint{{background:#45B792;color:#fff;padding:10px 16px;display:inline-block;margin:6px 8px 6px 0}}
.hi{{background:rgba(220,38,38,0.12);border-bottom:2px solid #dc2626}}
.note{{font:12px/1.5 Pretendard,"Malgun Gothic",sans-serif;color:#444;background:#f7f7f8;border-left:3px solid #0C3178;padding:8px 12px;margin-top:14px;white-space:normal}}
'''


def build_pages():
    # A-01: d-G (FundGuide) vs n-G / a-G / o-G / y-G
    a01 = (
        '<div class="hd">A-01 · d–G 간격 과밀 (S-22: FundGuide vs FnGuide · DataGuide · CryptoGuide · CompanyGuide)</div>'
        '<div class="sub">d–G: 커닝 0, 평균 간격 161 (nH 대비 0.64배 — 로고 19종 중 최저, 비교 서체 6종 0.68~0.80배보다 좁음)</div>'
        '<div class="row"><span class="lbl">120px</span><span style="font-size:120px">Fun<span class="hi">dG</span>uide &nbsp;FnGuide &nbsp;DataGuide &nbsp;CryptoGuide</span></div>'
        '<div class="row"><span class="lbl">120px</span><span style="font-size:120px">CompanyGuide &nbsp;Bon<span class="hi">dG</span>uide &nbsp;Quant<span class="hi">iG</span>uide</span></div>'
        '<div class="row"><span class="lbl">56px 반전</span>'
        '<span class="dark" style="font-size:56px">FundGuide</span>'
        '<span class="dark" style="font-size:56px">FnGuide</span>'
        '<span class="dark" style="font-size:56px">DataGuide</span>'
        '<span class="dark" style="font-size:56px">CompanyGuide</span></div>'
        '<div class="row"><span class="lbl">24px 최소</span><span style="font-size:24px">FundGuide &nbsp;FnGuide &nbsp;DataGuide &nbsp;CryptoGuide &nbsp;CompanyGuide</span></div>'
        '<div class="note">실측(cap=700, y=0~700 평균 / nH=251 비율): dG 161(0.64) · nG 219(0.87) · aG 225(0.90) · oG 234(0.93) · yG 255(1.02). 같은 받침 기둥+둥근 대문자 쌍 dO(159)·dQ(160)·dC(161)·iG(173)도 동일 패턴.</div>'
    )

    # A-02: t-y / ft-y / r-v collision
    a02 = (
        '<div class="hd">A-02 · t–y · f_t–y · r–v 상단 깃발 충돌 (S-23, 양수 커닝 누락)</div>'
        '<div class="sub">t–y · f_t–y 커닝 0 (최소 거리 6), r–v 커닝 0 (최소 거리 7) — 형제 쌍 t–u/i(+20), r–u/p(+15)와 달리 +0으로 남아 36~72px에서 맞붙음</div>'
        '<div class="row"><span class="lbl">140px</span><span style="font-size:140px">Fi<span class="hi">fty</span> &nbsp;Equi<span class="hi">ty</span> &nbsp;Se<span class="hi">rv</span>ice &nbsp;Cu<span class="hi">rv</span>e</span></div>'
        '<div class="row"><span class="lbl">72px</span><span style="font-size:72px">Fifty &nbsp;Equity &nbsp;Volatility &nbsp;Service &nbsp;Curve &nbsp;Reserve</span></div>'
        '<div class="row"><span class="lbl">36px</span><span style="font-size:36px">Fifty &nbsp;Equity &nbsp;Volatility &nbsp;Service &nbsp;Curve &nbsp;Financial Services &nbsp;Yield Curve</span></div>'
        '<div class="row"><span class="lbl">36px 반전</span><span class="dark" style="font-size:36px">Fifty &nbsp;Equity &nbsp;Volatility &nbsp;Service &nbsp;Curve</span></div>'
        '<div class="note">실측(x-height 구간 최소 거리): f_t–y 6 · t–y 6 · r–v 7 (36px에서 0.22~0.25px 미만으로 닿음). 단, 하단 빈 면적은 nn 대비 2.02~2.11배이므로 +15~+20 선에서 절제 보정 필요.</div>'
    )

    # A-03: XI/XK/YI/YK/VI/VK/WI/WK
    a03 = (
        '<div class="hd">A-03 · 대문자 X/Y/V/W 뒤 I/K 과도한 음수 커닝으로 인한 깃발 근접·충돌</div>'
        '<div class="sub">I(xMin 27)·K(xMin 26)는 H·E·L·M·N·P·R(xMin 26)과 왼쪽 깃발 모양이 같으나 커닝이 -10~-20 더 당겨져 X–I(14)·Y–I(16)가 거의 닿음</div>'
        '<div class="row"><span class="lbl">120px</span><span style="font-size:120px">FI<span class="hi">XI</span>NG &nbsp;A<span class="hi">XI</span>S &nbsp;<span class="hi">YI</span>ELD &nbsp;F<span class="hi">XI</span> &nbsp;<span class="hi">VI</span>X</span></div>'
        '<div class="row"><span class="lbl">72px</span><span style="font-size:72px">FIXED INCOME &nbsp;AXIS &nbsp;YIELD CURVE &nbsp;VISION &nbsp;WISE &nbsp;FnVIX</span></div>'
        '<div class="row"><span class="lbl">36px</span><span style="font-size:36px">FIXED INCOME &nbsp;AXIS &nbsp;YIELD CURVE &nbsp;VISION &nbsp;WISE &nbsp;SERVICE &nbsp;ADVISORY &nbsp;FXI &nbsp;VIX</span></div>'
        '<div class="note">실측 커닝 비교: X–H/E/L -35 vs X–I/K -55 (최소 거리 XK 13, XI 14) | Y–H -25 vs Y–I/K -40 (최소 거리 YK 15, YI 16) | V–H -25 vs V–I/K -35 (최소 거리 VK 22, VI 23).</div>'
    )

    # A-04: S-24 digit 1 stem width & figure height
    a04 = (
        '<div class="hd">A-04 · 숫자 1 세로 기둥 과중 및 대문자 대비 높이 (S-24)</div>'
        '<div class="sub">1 기둥 두께 139 = 대문자 H(129)의 1.08배, I(125)의 1.11배 (비교 서체 6종은 모두 0.89~0.97배) · 숫자 높이 644(H=700의 92%)</div>'
        '<div class="row"><span class="lbl">200px</span><span style="font-size:200px">H1 &nbsp;I1 &nbsp;11 &nbsp;100 &nbsp;2011 &nbsp;11.7%</span></div>'
        '<div class="row"><span class="lbl">120px</span><span style="font-size:120px">KOSPI 100 &nbsp;H1 2026 &nbsp;TOP 11 &nbsp;FnGuide 2026</span></div>'
        '<div class="row"><span class="lbl">72px</span><span style="font-size:72px">ANNUAL REPORT 2026 &nbsp;KOSPI 100 &nbsp;H1 2011 &nbsp;Research 11.7%</span></div>'
        '<div class="note">실측 기둥 두께: H=129, I=125, l=120, n=120, 0곡선=133~138, 1직선=139 (기둥/높이 비: 1은 21.6% vs I는 17.9%). 비교 서체 st1/stH: Times Bold 0.89 · Palatino 0.91 · Constantia Bold 0.92 · Candara Bold 0.92 · Georgia Bold 0.95 · Segoe UI Semibold 0.97.</div>'
    )

    # A-05: S-23 r-u (FnSpectrum) & q-u
    a05 = (
        '<div class="hd">A-05 · r–u (FnSpectrum) 및 q–u 상단 깃발 과밀 (S-23)</div>'
        '<div class="sub">r–u 최소 거리 14 (커닝 +15), q–u 최소 거리 9 (커닝 +25) — 24~56px에서 상단 깃발이 거의 맞닿아 보임 (하단 면적은 넓어 +10~+15 절제 보정 권장)</div>'
        '<div class="row"><span class="lbl">140px</span><span style="font-size:140px">FnSpect<span class="hi">ru</span>m &nbsp;t<span class="hi">ru</span>ly &nbsp;<span class="hi">qu</span>arters</span></div>'
        '<div class="row"><span class="lbl">72px</span><span style="font-size:72px">FnSpectrum &nbsp;truly &nbsp;quarters &nbsp;Quality &nbsp;Liquidity</span></div>'
        '<div class="row"><span class="lbl">56px 반전</span><span class="dark" style="font-size:56px">FnSpectrum</span><span class="dark" style="font-size:56px">quarters truly</span></div>'
        '<div class="row"><span class="lbl">24px 최소</span><span style="font-size:24px">FnSpectrum &nbsp;quarters &nbsp;truly &nbsp;</span><span class="dark" style="font-size:24px;padding:6px 10px">FnSpectrum</span></div>'
        '<div class="note">실측(x-height 구간): r–u 최소 14 / 평균 1.80×nn (비교 서체 최소 23~70), q–u 최소 9 / 평균 1.30×nn (비교 서체 최소 77~138).</div>'
    )

    # A-06: S-25 I vs l
    a06 = (
        '<div class="hd">A-06 · 대문자 I 와 소문자 l 의 단독·소형 크기 오독 위험 (S-25 · S-26)</div>'
        '<div class="sub">I(원본 로고 22자 고유 형태, 왼쪽 위 깃발만 있음)가 혼자 나오면 l로 오독됨 — 특히 향후 FnAI 는 24~56px에서 FnAl 과 거의 구별 불가</div>'
        '<div class="row"><span class="lbl">120px</span><span style="font-size:120px"><span class="hi">FnAI</span> &nbsp;FnAl &nbsp;<span class="hi">FnIndex</span> &nbsp;WiseIndex &nbsp;KOSPI &nbsp;Illinois</span></div>'
        '<div class="row"><span class="lbl">56px 반전</span>'
        '<span class="dark" style="font-size:56px">FnAI</span>'
        '<span class="dark" style="font-size:56px">FnAl</span>'
        '<span class="mint" style="font-size:56px">FnIndex</span>'
        '<span class="mint" style="font-size:56px">WiseIndex</span>'
        '<span class="dark" style="font-size:56px">FnAPI</span></div>'
        '<div class="row"><span class="lbl">24px 최소</span><span style="font-size:24px">FnAI &nbsp;FnAl &nbsp;FnIndex &nbsp;WiseIndex &nbsp;FnAIMS &nbsp;FnAPI &nbsp;KOSPI &nbsp;Global</span></div>'
        '<div class="note">실측: I (27,0,258,700)은 원본 logo-font I (27,0,261,701)와 동일하며 아래·오른쪽 장식이 없음. l (-6,-11,296,697)의 아래 꼬리는 24px에서 약 2px 이하라 단독 노출 시 I/l 변별이 어려움. 기본 I 보존 + 대체 글자(ss01) 도입 검토 권장.</div>'
    )

    # A-07: X self-intersection diagram (exact SVG from font coordinates)
    a07 = (
        '<div class="hd">A-07 · v1.34 새 윤곽 X 오른쪽 아래 발끝 1단위 자기교차 (기술 점검)</div>'
        '<div class="sub">화면 시각 품질은 v1.33보다 개선되었으나, 전체 글리프 중 유일하게 X 윤곽에 (540,0)→(539,1) 1단위 역주행 교차가 남음</div>'
        '<div style="display:flex;gap:36px;align-items:center;margin:12px 0">'
        '  <div style="text-align:center">'
        '    <div style="font-size:220px;line-height:1">X</div>'
        '    <div style="font:12px Pretendard,sans-serif;color:#666">220px 화면 출력 (시각 결함 없음)</div>'
        '  </div>'
        '  <div>'
        '    <svg width="520" height="260" viewBox="0 0 520 260" style="border:1px solid #ddd;background:#fafafa">'
        '      <text x="14" y="24" font-family="Pretendard,sans-serif" font-size="13" font-weight="700" fill="#111">오른쪽 아래 발끝(x=535~545, y=-2~6) 초확대 윤곽선</text>'
        '      <line x1="20" y1="210" x2="500" y2="210" stroke="#bbb" stroke-dasharray="4 4"/>'
        '      <text x="415" y="226" font-family="Pretendard,sans-serif" font-size="11" fill="#666">y = 0 기준선</text>'
        '      <line x1="20" y1="185" x2="500" y2="185" stroke="#93c5fd" stroke-dasharray="3 3"/>'
        '      <text x="415" y="177" font-family="Pretendard,sans-serif" font-size="11" fill="#2563eb">y = 1 발끝선</text>'
        '      <polyline points="120,48 240,210 200,185 480,185" fill="none" stroke="#111" stroke-width="2.5"/>'
        '      <line x1="240" y1="210" x2="200" y2="185" stroke="#dc2626" stroke-width="3.5"/>'
        '      <circle cx="240" cy="210" r="6" fill="#dc2626"/>'
        '      <text x="250" y="228" font-family="Pretendard,sans-serif" font-size="12" fill="#dc2626" font-weight="700">점 13: (540, 0) 돌출</text>'
        '      <circle cx="200" cy="185" r="6" fill="#2563eb"/>'
        '      <text x="68" y="180" font-family="Pretendard,sans-serif" font-size="12" fill="#2563eb" font-weight="700">점 14: (539, 1) 역주행</text>'
        '      <circle cx="221" cy="185" r="7" fill="none" stroke="#dc2626" stroke-width="2.5"/>'
        '      <text x="234" y="164" font-family="Pretendard,sans-serif" font-size="12" fill="#dc2626">교차점 (539.4, 1)</text>'
        '      <text x="315" y="201" font-family="Pretendard,sans-serif" font-size="11" fill="#111">→ (707, 1) 로 직진</text>'
        '    </svg>'
        '  </div>'
        '</div>'
        '<div class="note">v1.33 교차 글리프 10개 중 9개(E·H·L·N·T·f_f·f_f_i·f_i·*)는 v1.34에서 완전히 정리되었고, 새 윤곽 X에만 1.4단위 역주행 교차가 남음. 점 (540,0)을 정리하고 발끝 y=1을 y=0 기준선으로 맞추면 깔끔히 해소됨.</div>'
    )

    return [
        ("A-01", 1500, a01),
        ("A-02", 1500, a02),
        ("A-03", 1500, a03),
        ("A-04", 1500, a04),
        ("A-05", 1500, a05),
        ("A-06", 1500, a06),
        ("A-07", 1100, a07),
    ]


def shoot_one(port, item):
    code, width, body = item
    html = HTML_DIR / f"{code}.html"
    png = IMG_DIR / f"{code}.png"
    doc = f'<!doctype html><html lang="ko"><meta charset="utf-8"><style>{BASE_CSS}</style>{body}'
    html.write_text(doc, encoding="utf-8")
    url = f"http://127.0.0.1:{port}/" + quote(html.relative_to(ROOT).as_posix())
    page = orca("tab", "create", "--url", url)["browserPageId"]
    try:
        orca("viewport", "--page", page, "--width", str(width), "--height", "900", "--scale", "1")
        for _ in range(40):
            st = json.loads(orca("eval", "--page", page, "--expression", READY)["result"])
            if st["s"] == "complete" and not any(f.endswith(":loading") for f in st["f"]):
                break
            time.sleep(0.2)
        shutil.copyfile(orca("full-screenshot", "--page", page)["path"], png)
    finally:
        orca("tab", "close", "--page", page)
    im = Image.open(png).convert("RGB")
    box = ImageChops.difference(im, Image.new("RGB", im.size, "#fff")).getbbox()
    if box:
        im.crop((0, 0, im.width, min(im.height, box[3] + 28))).save(png, optimize=True)
    return f"{code}: {im.size}"


def main():
    HTML_DIR.mkdir(parents=True, exist_ok=True)
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    srv = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        with ThreadPoolExecutor(3) as ex:
            for r in ex.map(partial(shoot_one, srv.server_port), build_pages()):
                print(r, flush=True)
    finally:
        srv.shutdown()


if __name__ == "__main__":
    main()

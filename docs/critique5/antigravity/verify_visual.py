"""안티그라비티 5차 크리틱: 수치로 찾은 후보들을 실제 로고·제목 크기에서 눈으로 검증하기 위한 표본 생성"""
import json, os, shutil, subprocess, threading, time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import quote
from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parent.parent.parent.parent
OUT = ROOT / "docs/critique5/antigravity"
ORCA = os.environ.get("ORCA_CLI_COMMAND", "orca")

V134_REL = "../../../out/font-update/v1.34/fonts/FnGuideLogotype-Regular.otf"
V133_REL = "../../../out/font-update/v1.33/fonts/FnGuideLogotype-Regular.otf"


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


def shoot_html(port, name, width, body):
    html = OUT / f"{name}.html"
    png = OUT / f"{name}.png"
    doc = (
        '<!doctype html><html lang="ko"><meta charset="utf-8"><style>'
        f'@font-face{{font-family:Fn;src:url("{V134_REL}")}}'
        f'@font-face{{font-family:FnOld;src:url("{V133_REL}")}}'
        'body{margin:0;padding:36px;background:#fff;color:#111;font-family:Fn;font-kerning:normal;font-feature-settings:"kern" 1,"liga" 1}'
        '.cap{font:600 13px/1.4 Pretendard,"Malgun Gothic",sans-serif;color:#555;margin:24px 0 6px;border-top:1px solid #e5e5e5;padding-top:12px}'
        '.cap:first-of-type{margin-top:0;border-top:none;padding-top:0}'
        '.row{line-height:1.18;white-space:nowrap;margin:4px 0}'
        '.dark{background:#0C3178;color:#fff;padding:12px 18px;display:inline-block;margin:4px 8px 4px 0}'
        '.lbl{font:12px/1 Pretendard,"Malgun Gothic",sans-serif;color:#888;display:inline-block;width:54px}'
        '</style>' + body
    )
    html.write_text(doc, encoding="utf-8")
    url = f"http://127.0.0.1:{port}/" + quote(html.relative_to(ROOT).as_posix())
    page = orca("tab", "create", "--url", url)["browserPageId"]
    try:
        orca("viewport", "--page", page, "--width", str(width), "--height", "1000", "--scale", "1")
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
        im.crop((0, 0, im.width, min(im.height, box[3] + 36))).save(png, optimize=True)
    return str(png)


def block(title, lines):
    out = f'<div class="cap">{title}</div>'
    for sz, text in lines:
        out += f'<div class="row"><span class="lbl">{sz}px</span><span style="font-size:{sz}px">{text}</span></div>'
    return out


def main():
    p1 = (
        block("1. S-22 소문자 + G (dG vs nG·aG·oG·yG) — 실제 로고 크기 24 / 56 / 120px", [
            (120, "FundGuide  FnGuide  DataGuide  CryptoGuide"),
            (120, "CompanyGuide  CompanyGlobal  BondGuide  QuantiGuide"),
            (56, "FundGuide  FnGuide  DataGuide  CryptoGuide  CompanyGuide"),
            (24, "FundGuide  FnGuide  DataGuide  CryptoGuide  CompanyGuide  CompanyGlobal"),
        ])
        + '<div class="row"><span class="dark" style="font-size:56px">FundGuide</span>'
          '<span class="dark" style="font-size:56px">FnGuide</span>'
          '<span class="dark" style="font-size:56px">DataGuide</span>'
          '<span class="dark" style="font-size:56px">CompanyGuide</span></div>'
        + block("2. S-23 좁은 쌍 (ty / fty / rv / qu / ru) — 실제 크기 24 / 36 / 72 / 120px", [
            (120, "Fifty  Equity  Volatility  Service  Curve"),
            (120, "FnSpectrum  truly  quarters  Quality  Public"),
            (72, "Fifty Equity Service Curve FnSpectrum truly quarters Public"),
            (36, "Fifty Equity Volatility Service Curve FnSpectrum truly quarters Public"),
            (24, "FnSpectrum  Fifty  Equity  Service  quarters  truly"),
        ])
        + '<div class="row"><span class="dark" style="font-size:56px">FnSpectrum</span>'
          '<span class="dark" style="font-size:24px">FnSpectrum</span>'
          '<span class="dark" style="font-size:36px">Equity Service Fifty quarters</span></div>'
    )

    p2 = (
        block("3. 대문자 XI / XK / YI / YK / VI / VK / WI / WK 실제 제목·약어 크기 검증", [
            (120, "FIXED  AXIS  YIELD  VISION  WISE  FXI  VIX"),
            (120, "SERVICE  ADVISORY  FnVIX  FnKYC  FnAI  FnESG"),
            (72, "FIXED INCOME  AXIS  YIELD CURVE  VISION  WISE  SERVICE  VIX"),
            (36, "FIXED INCOME  AXIS  YIELD CURVE  VISION  WISE  SERVICE  ADVISORY  VIX  FXI"),
        ])
        + block("4. S-24 숫자 1 기둥 굵기 및 숫자 높이 — 실제 크기 36 / 72 / 120 / 240px", [
            (200, "H1  I1  11  100  2011  11.7%"),
            (120, "KOSPI 100  H1 2026  TOP 11  11.7%  FnGuide 2026"),
            (72, "ANNUAL REPORT 2026  KOSPI 100  H1 2011  Research 11.7%"),
            (36, "ANNUAL REPORT 2026  KOSPI 100  H1 2011  Research 11.7%"),
        ])
        + block("5. S-25 I vs l 및 S-26 확장 이름 — 24 / 56 / 120px", [
            (120, "FnAI  FnAl  FnIndex  WiseIndex  FnAIMS  FnAPI  KOSPI"),
            (120, "FnTrade  FnWallet  FnYield  FnCloud  FnQuant  FnBond  FnTax"),
            (56, "FnAI  FnAl  FnIndex  WiseIndex  FnAPI  Illinois  All Index"),
            (24, "FnAI  FnAl  FnIndex  WiseIndex  FnAIMS  FnAPI  KOSPI  Global"),
        ])
    )

    srv = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        r1 = shoot_html(srv.server_port, "check_1_s22_s23", 1900, p1)
        r2 = shoot_html(srv.server_port, "check_2_caps_s24_s25_s26", 1900, p2)
        print("OK:", r1, r2)
    finally:
        srv.shutdown()


if __name__ == "__main__":
    main()

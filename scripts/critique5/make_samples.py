"""5차 디자인 크리틱 공통 표본 (docs/critique5/02-방법.md). 로고·제목 기준, 대상 v1.34.

해설 없이 그리기만 한 그림을 오르카 브라우저로 찍는다(사용자 요청). 여러 장을 동시에(최대 3개) 찍는다.
오르카 브라우저는 file:// 에서 서체를 막으므로, 찍는 동안만 이 PC 안에서 열리는 주소(127.0.0.1)로 보여 준다.
실행: py scripts/critique5/make_samples.py
결과: docs/critique5/sample/ (가 묶음) · sample/나중에/ (첫 관찰을 적은 뒤에 여는 나 묶음)
"""
import json
import os
import shutil
import subprocess
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import quote

from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parent.parent.parent
OUT = ROOT / "docs/critique5/sample"
ORCA = os.environ.get("ORCA_CLI_COMMAND", "orca")
# 각 HTML 에서 서체까지의 상대 경로(컴퓨터마다 폴더가 달라도 열리게)
FONTS = {"Fn": "v1.34", "FnOld": "v1.33", "FnLogo": "logo-font"}
PATHS = {"v1.34": "out/font-update/v1.34/fonts", "v1.33": "out/font-update/v1.33/fonts", "logo-font": "out/font-update/logo-font"}

ALL = ("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
       "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~‘’“”–—…₩−±×·▲▼°‰™®")
LIGS = ["fi", "fl", "fb", "fh", "fk", "ff", "ffi", "ffl", "ft", "fj"]
ORIGINAL = "AaDdFGIicemnopQRstuWxy"
DRAWN = {"fnguide", "fnguide-ci", "retamin", "fnguide-kr"}  # 서체로 조판하지 않은 원본·한글 로고


def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;")


def head(depth):
    up = "../" * depth
    faces = "".join(f'@font-face{{font-family:{k};src:url("{up}{PATHS[v]}/FnGuideLogotype-Regular.otf")}}' for k, v in FONTS.items())
    return (f'<!doctype html><html lang="ko"><meta charset="utf-8"><style>{faces}'
            'body{margin:0;padding:40px;background:#fff;color:#111;font-family:Fn;font-kerning:normal;font-feature-settings:"kern" 1,"liga" 1}'
            '.cap{font:14px/1.4 Pretendard,"Malgun Gothic",sans-serif;color:#666;margin:32px 0 10px}.cap:first-of-type{margin-top:0}'
            '.t{line-height:1.2;white-space:nowrap}</style>')


def cap(t):
    return f'<div class="cap">{t}</div>'


def line(text, size, font="Fn", extra=""):
    return f'<div class="t" style="font-family:{font};font-size:{size}px;{extra}">{esc(text)}</div>'


def cells(chars, size, extra=""):
    return "".join(f'<span style="display:inline-block;min-width:{size*.9:.0f}px;text-align:center;margin:0 8px 12px 0;'
                   f'border-bottom:1px solid #eee;font-size:{size}px;{extra}">{esc(c)}</span>' for c in chars)


def logos():
    s = (ROOT / "out/brand-site/logos.js").read_text(encoding="utf-8")
    d = json.loads(s[s.index("{"):s.rindex("}") + 1])
    color = {g["id"]: g["color"] for g in d["groups"]}
    ls = [l for l in d["logos"] if l["kind"] in ("bi", "logotype") and l.get("white") and l["id"] not in DRAWN]
    own = {"wisereport": "#594FC8", "fnapi": "#2457C5", "quantiwise": "#2D2D30"}  # build_logotypes.py 의 서비스별 바탕색
    return ls, lambda l: own.get(l["id"]) or color[l["group"]]


def logo_grid(ls, key, h, bg):
    out = ""
    for l in ls:
        svg = l[key].replace("<svg ", f'<svg style="height:{h * l["h"] / 28:.1f}px;width:auto;display:block;overflow:visible" ', 1)
        out += (f'<div style="display:inline-block;margin:0 12px 12px 0;padding:{h*.4:.0f}px {h*.6:.0f}px;'
                f'background:{bg(l)}">{svg}</div>')
    return out


def pages():
    ls, col = logos()
    white = lambda l: "#fff"
    print("서체로 조판한 로고", len(ls), [l["name"] for l in ls])
    yield "1-글자", 1500, cap("수록 글자 72px, 글자마다 따로") + cells(ALL, 72) + cap("합자 10종") + cells(LIGS, 72)
    yield "2-로고-크게", 1900, cap(f"서체로 조판한 로고 {len(ls)}종, 대문자 높이 약 120px") + logo_grid(ls, "svg", 120, white)
    yield "3-로고-바탕색·작게", 1700, (cap("사업 색 바탕 흰색 판, 대문자 높이 약 56px") + logo_grid(ls, "white", 56, col)
                                 + cap("대문자 높이 약 24px (사용 규칙의 최소 크기)") + logo_grid(ls, "svg", 24, white) + logo_grid(ls, "white", 24, col))
    titles = ["FINANCIAL DATA PLATFORM", "ANNUAL REPORT 2026", "Your Best Financial Guide",
              "Quarterly Market Outlook", "Portfolio Analytics & Risk", "Top 10 Funds of 2026", "KOSPI 200 & Global ETF"]
    yield "4-제목", 1900, "".join(cap(f"{s}px") + "".join(line(t, s) for t in titles) for s in (36, 72, 120))
    yield "5-제목-아주크게", 2600, cap("240px") + "".join(line(t, 240) for t in ["FnGuide 2026", "Data & Index", "WAVY Tax Quiz", "Jacket flow", "Research 11.7%"])
    b = "".join(f'<div style="background:{c};color:#fff;padding:18px 28px;margin-bottom:10px">{line("Your Best Financial Guide 2026", 72)}{line("ANNUAL REPORT & Market Outlook", 36)}</div>'
                for c in ("#94243A", "#B9023D", "#45B792", "#0C3178", "#1C1C3A", "#594FC8"))
    yield "6-제목-바탕색", 1500, cap("흰 글자 72px · 36px") + b
    b = cap("왼쪽 처음 로고 서체 · 오른쪽 v1.34, 140px, 커닝 끔")
    b += "".join(f'<div style="display:inline-flex;align-items:baseline;gap:6px;margin:0 26px 18px 0;font-size:140px;font-kerning:none;font-feature-settings:\'kern\' 0">'
                 f'<span style="font-family:FnLogo">{c}</span><span>{c}</span></div>' for c in ORIGINAL)
    yield "7-원본비교", 1900, b
    # 나 묶음
    def ba(text, s=120):
        return ('<div style="display:grid;grid-template-columns:60px 1fr;align-items:center;margin-bottom:6px">'
                + "".join(f'<div class="cap" style="margin:0">{v}</div>{line(text, s, f)}' for v, f in (("v1.33", "FnOld"), ("v1.34", "Fn"))) + "</div>")
    changed = [("&  X  z  s", 240), ("fl ffl ff ffi fb fh fk", 160), ("‰ … ® ™ *", 200), ("LATTE HOTEL TNT", 120), ("PFGuide FnARES FnAPI", 120),
               ("FnGuide.com QuantiWise", 120), ("Visual Wave dVd lWl", 120), ("coffee after fare", 120), ("₩1,234 23°C", 120)]
    yield "나중에/8-전후", 2000, cap("위 v1.33 · 아래 v1.34") + "".join(ba(t, s) for t, s in changed)
    hold = [("S-22 소문자 뒤 G", ["DataGuide CompanyGuide", "FundGuide CryptoGuide"]), ("S-23 좁은 쌍", ["Fifty quarters truly", "FnSpectrum Quality"]),
            ("S-24 숫자 1", ["H1 11 2011 KOSPI 100"]), ("S-25 I 와 l", ["FnIndex WiseIndex", "Illinois All Index"]),
            ("S-26 앞으로 생길 수 있는 이름 꼴 (지어낸 보기)", ["FnTrade FnWallet FnYield", "FnESG FnKYC FnAI", "TaxGuide ValueWise"])]
    yield "나중에/9-보류확대", 1900, "".join(cap(c + " — 140px") + "".join(line(t, 140) for t in ts) for c, ts in hold)


def orca(*args):
    r = subprocess.run([ORCA, "browser", *args, "--json"], capture_output=True, timeout=40)
    d = json.loads(r.stdout.decode("utf-8") or "{}")
    if not d.get("ok"):
        raise RuntimeError(f"오르카 {args[0]} 실패: {d.get('error') or r.stderr.decode('utf-8', 'replace')}")
    return d["result"]


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


READY = "JSON.stringify({s:document.readyState,f:[...document.fonts].map(x=>x.family+':'+x.status)})"


def shoot(port, args):
    name, w, body = args
    html = OUT / f"{name}.html"
    png = html.with_suffix(".png")
    html.write_text(head(4 if "/" in name else 3) + body, encoding="utf-8")
    url = f"http://127.0.0.1:{port}/" + quote(html.relative_to(ROOT).as_posix())
    page = orca("tab", "create", "--url", url)["browserPageId"]
    try:
        orca("viewport", "--page", page, "--width", str(w), "--height", "1000", "--scale", "1")
        for _ in range(40):
            st = json.loads(orca("eval", "--page", page, "--expression", READY)["result"])
            if st["s"] == "complete" and not any(f.endswith(":loading") for f in st["f"]):
                break
            time.sleep(0.25)
        need = [k for k in FONTS if f"font-family:{k}" in body or k == "Fn"]
        bad = [k for k in need if f"{k}:loaded" not in st["f"]]
        if bad:
            raise RuntimeError(f"{name}: 서체를 불러오지 못함 {bad} {st}")
        shutil.copyfile(orca("full-screenshot", "--page", page)["path"], png)
    finally:
        orca("tab", "close", "--page", page)
    im = Image.open(png).convert("RGB")
    box = ImageChops.difference(im, Image.new("RGB", im.size, "#fff")).getbbox()
    size = im.size
    im.crop((0, 0, im.width, min(im.height, box[3] + 40))).save(png, optimize=True)
    return f"{name} {size[0]}x{size[1]} 서체 {need} 확인" + (" ⚠ 오른쪽 잘림" if box[2] >= size[0] - 2 else "")


if __name__ == "__main__":
    (OUT / "나중에").mkdir(parents=True, exist_ok=True)
    srv = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    with ThreadPoolExecutor(3) as ex:
        for r in ex.map(partial(shoot, srv.server_port), list(pages())):
            print(r, flush=True)
    srv.shutdown()

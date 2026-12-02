"""4차 디자인 크리틱 공통 표본 (docs/critique4/03-합의된-방법.md 8장).

해설·표시 없이 그리기만 한 그림을 만든다. 실제 화면 그리기(작은 크기의 획 유지 등)를 보려고
크롬으로 HTML 을 그려 PNG 로 찍는다.

실행: py scripts/critique4/make_samples.py
결과: docs/critique4/sample/ (HTML + PNG)
  가 묶음(처음 보는 표본): 1-일람표 2-로고 3-조판 4-크기 5-안쪽비교
  나 묶음(첫 관찰을 적은 뒤에 여는 표본): 6-범위밖확대
"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
OUT = ROOT / "docs" / "critique4" / "sample"
FONT = (ROOT / "out/font-update/v1.33/fonts/FnGuideLogotype-Regular.otf").as_uri()
LOGOFONT = (ROOT / "out/font-update/logo-font/FnGuideLogotype-Regular.otf").as_uri()
CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe"

BASE = f"""<!doctype html><meta charset="utf-8"><style>
@font-face{{font-family:Fn;src:url("{FONT}")}}
@font-face{{font-family:FnLogo;src:url("{LOGOFONT}")}}
body{{margin:0;padding:40px;background:#fff;color:#111;font-family:Fn;font-kerning:normal;font-feature-settings:"kern" 1,"liga" 1}}
.cap{{font:12px/1.4 Pretendard,"Malgun Gothic",sans-serif;color:#888;margin:28px 0 8px}}
.cap:first-child{{margin-top:0}}
.dark{{background:#1C1C3A;color:#fff;padding:24px 28px}}
</style>"""

ALL = ("ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 "
       "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~ ‘’“”–—… ₩−±×· ▲▼°‰™®")
LIGS = ["fi", "fl", "fb", "fh", "fk", "ff", "ffi", "ffl", "ft", "fj"]
ORIGINAL = "AaDdFGIicemnopQRstuWxy"


def page(name, body, h, w=1400):
    html = OUT / f"{name}.html"
    html.write_text(BASE + body, encoding="utf-8")
    subprocess.run([CHROME, "--headless", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
                    f"--screenshot={OUT / (name + '.png')}", f"--window-size={w},{h}", "--virtual-time-budget=3000",
                    html.as_uri()], check=True, capture_output=True)
    print(name)


def cells(chars, size, font="Fn", feat=""):
    style = f"font-family:{font};font-size:{size}px;{feat}"
    return "".join(f'<span style="display:inline-block;min-width:{size*0.9:.0f}px;text-align:center;margin:0 6px 10px 0;'
                   f'border-bottom:1px solid #eee;{style}">{c}</span>' for c in chars)


def s1():
    chars = [c for c in ALL if c != " "]
    b = '<div class="cap">수록 문자 (커닝·합자 끔, 글자마다 따로)</div>'
    b += f'<div style="font-feature-settings:\'kern\' 0,\'liga\' 0">{cells(chars, 56)}</div>'
    b += '<div class="cap">합자 10종 (liga 켬)</div>' + cells(LIGS, 56)
    b += '<div class="cap">고정폭 숫자 (tnum 켬) — 0~9 + − ±</div>' + cells(list("0123456789+−±"), 56, feat="font-feature-settings:'tnum' 1")
    b += '<div class="cap">비례 숫자 (tnum 끔)</div>' + cells(list("0123456789+−±"), 56)
    page("1-일람표", b, 900)


def s2():
    s = (ROOT / "out/brand-site/logos.js").read_text(encoding="utf-8")
    d = json.loads(s[s.index("{"):s.rindex("}") + 1])
    color = {g["id"]: g["color"] for g in d["groups"]}
    logos = [l for l in d["logos"] if l["kind"] in ("bi", "logotype") and l.get("white") and l["id"] != "fnguide-kr"]  # 한글 로고는 다루지 않음
    def grid(key, h, bg):
        out = ""
        for l in logos:
            svg = l[key].replace("<svg ", f'<svg style="height:{h}px;width:auto" ', 1)
            out += (f'<div style="display:inline-flex;align-items:center;justify-content:center;margin:0 10px 10px 0;'
                    f'padding:{h*0.4:.0f}px {h*0.6:.0f}px;background:{bg(l)}">{svg}</div>')
        return out
    b = f'<div class="cap">서체로 조판한 로고타입 {len(logos)}종 — 흰 바탕 컬러 판 (높이 56px)</div>' + grid("svg", 56, lambda l: "#fff")
    b += '<div class="cap">사업 색 바탕 흰색 판 (높이 56px)</div>' + grid("white", 56, lambda l: color[l["group"]])
    b += '<div class="cap">헤더 크기 (높이 20px)</div>' + grid("svg", 20, lambda l: "#fff")
    b += grid("white", 20, lambda l: color[l["group"]])
    page("2-로고", b, 2700)


def s3():
    rows = [
        ("대문자 제목", 64, "FINANCIAL DATA PLATFORM<br>ANNUAL REPORT 2026<br>WAVY LATTE TAVERN AVENUE"),
        ("대소문자 제목", 64, "Your Best Financial Guide<br>Quarterly Market Outlook<br>Portfolio Analytics &amp; Risk"),
        ("영어 문장", 28, "FnGuide provides comprehensive financial information, including company fundamentals, "
                        "consensus estimates, fund performance and index data, to institutional and retail investors. "
                        "The quick brown fox jumps over the lazy dog. After fifty days, the office staff lifted the soft gift."),
        ("숫자·기호 (tnum 끔)", 32, "KOSPI 2,734.56 ▲12.34 (+0.45%) · KOSDAQ 871.20 ▼3.08 (−0.35%)<br>"
                                 "₩123,456,789 ±0.45% × 1.5 = ₩185,185,183 · 23.5°C · 3.2‰ · FnGuide™ · FnGuide®"),
    ]
    b = ""
    for cap, size, text in rows:
        b += f'<div class="cap">{cap} — {size}px</div><div style="font-size:{size}px;line-height:1.3">{text}</div>'
    table = [("종목", "현재가", "등락", "등락률"), ("삼성전자", "71,500", "▲1,200", "+1.71%"), ("SK하이닉스", "189,000", "▼4,500", "−2.33%"),
             ("NAVER", "214,000", "▲500", "+0.23%"), ("합계", "1,110,111", "▼2,800", "−0.99%")]
    for feat, cap in [("'tnum' 1", "표 — tnum 켬, 24px, 오른쪽 맞춤"), ("'tnum' 0", "표 — tnum 끔, 24px, 오른쪽 맞춤")]:
        trs = "".join("<tr>" + "".join(f'<td style="padding:4px 24px 4px 0;text-align:{"left" if i == 0 else "right"};'
                                       f'font-family:{"Pretendard,Malgun Gothic" if i == 0 and r[0] not in ("종목", "NAVER", "합계") else "Fn"}">{c}</td>'
                                       for i, c in enumerate(r)) + "</tr>" for r in table)
        b += f'<div class="cap">{cap}</div><table style="font-size:24px;border-collapse:collapse;font-feature-settings:{feat},\'kern\' 1">{trs}</table>'
    page("3-조판", b, 1500)


def s4():
    text = "FnGuide Hamburgefonstiv 0123456789 AVAWAY To Ty Wa"
    b = ""
    for dark in (False, True):
        b += f'<div class="cap">{"어두운 바탕 흰 글자" if dark else "흰 바탕 검은 글자"}</div>'
        inner = "".join(f'<div style="font-size:{s}px;line-height:1.35">{text}</div>' for s in (72, 36, 24, 16, 13))
        b += f'<div class="dark">{inner}</div>' if dark else inner
    b += '<div class="cap">사업 색 바탕 흰 글자 (24px · 16px)</div>'
    for c in ("#B9023D", "#0C3178", "#45B792", "#594FC8"):
        b += f'<div style="background:{c};color:#fff;padding:10px 20px;margin-bottom:6px"><span style="font-size:24px">{text}</span><br><span style="font-size:16px">{text}</span></div>'
    page("4-크기", b, 1300, 1800)


def s5():
    b = '<div class="cap">왼쪽: 처음 로고 서체(logo-font) · 오른쪽: v1.33 — 원본 로고 22자, 같은 크기(120px), 커닝 끔</div>'
    for c in ORIGINAL:
        b += (f'<div style="display:inline-flex;gap:4px;margin:0 22px 18px 0;border-bottom:1px solid #eee;font-size:120px;'
              f'font-feature-settings:\'kern\' 0,\'liga\' 0"><span style="font-family:FnLogo">{c}</span><span style="font-family:Fn">{c}</span></div>')
    b += '<div class="cap">낱말 (커닝 켬, 72px) — 위: logo-font · 아래: v1.33</div>'
    for w in ("FnGuide DataGuide", "WiseReport Retamin", "CompanyGuide QuantiWise"):
        b += f'<div style="font-size:72px;font-family:FnLogo">{w}</div><div style="font-size:72px;margin-bottom:16px">{w}</div>'
    page("5-안쪽비교", b, 1150, 1800)


def s6():
    groups = [("① G 아래 모서리", "G"), ("② 사선 끝 깎인 모서리", "RXZxzKlt"), ("③ 5 의 짧은 사선", "5"),
              ("④ & 몸통", "&"), ("⑤ 숫자·괄호·@·~", "0123456789()[]{}@~")]
    b = ""
    for cap, chars in groups:
        b += f'<div class="cap">{cap} — 240px</div><div style="font-size:240px;line-height:1.1;font-feature-settings:\'kern\' 0">' \
             + "".join(f'<span style="margin-right:20px">{c}</span>' for c in chars) + "</div>"
    page("6-범위밖확대", b, 2100, 2400)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for f in (s1, s2, s3, s4, s5, s6):
        f()

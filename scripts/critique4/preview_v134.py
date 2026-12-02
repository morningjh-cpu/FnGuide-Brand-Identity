"""v1.33 ↔ v1.34 전후 비교 페이지 → out/font-update/v1.34-preview/index.html (+ 확인용 PNG)
실행: py scripts/critique4/preview_v134.py
"""
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
OUT = ROOT / "out/font-update/v1.34-preview"
A = (ROOT / "out/font-update/v1.33/fonts/FnGuideLogotype-Regular.otf").as_uri()
B = (ROOT / "out/font-update/v1.34/fonts/FnGuideLogotype-Regular.otf").as_uri()
CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe"

ROWS = [
    ("S-01·S-02 겹친 윤곽·ff 이음 (64px)", 64, "LATTE ETF TAVERN ANNUAL staff coffee offer fifty"),
    ("S-03·S-04 합자 fi ffi fl ffl fb fh fk · 단독 l (120px)", 120, "fi ffi fl ffl l fb fh fk"),
    ("S-06 F–G · S-07 E–S · S-13 P–I · S-08 마침표 · S-12 W 앞 (72px)", 72, "PFGuide FnARES FnAPI<br>FnGuide.com QuantiWise CompanyWise"),
    ("S-16 f 뒤 a·e · S-19 °C · S-20 ₩ (56px)", 56, "after coffee offer safe · 23.5°C · ₩123,456 ₩185,185"),
    ("S-09 고정폭 숫자 (48px, tnum)", 48, '<span style="font-feature-settings:\'tnum\' 1">1,110,111<br>44,444<br>71,500</span>'),
    ("S-10 ‰ · S-14 ® · S-15 … · S-17 ▲▼ · S-18 * (64px)", 64, "3.2‰ 3.2% FnGuide™ FnGuide® wait… ▲12 ▼3,08 note*"),
    ("S-11 & · X · z (200px)", 200, "&amp;Xz"),
    ("문장 (28px)", 28, "FnGuide provides comprehensive financial information, including company fundamentals, consensus estimates, "
                       "fund performance and index data. After fifty days, the office staff lifted the soft gift & coffee."),
]


def page():
    css = f"""<style>@font-face{{font-family:A;src:url("{A}")}}@font-face{{font-family:B;src:url("{B}")}}
body{{margin:0;padding:32px 40px;background:#fff;color:#111;font:14px/1.5 Pretendard,"Malgun Gothic",sans-serif}}
h1{{font-size:22px;margin:0 0 4px}}.cap{{color:#666;margin:28px 0 6px;font-weight:600}}
.row{{display:grid;grid-template-columns:70px 1fr;align-items:center;border-top:1px solid #eee}}
.tag{{font-size:12px;color:#999}}.t{{line-height:1.25;padding:6px 0;font-kerning:normal;font-feature-settings:"kern" 1,"liga" 1}}
.A{{font-family:A}}.B{{font-family:B}}</style>"""
    b = '<h1>FnGuide Logotype v1.33 → v1.34</h1><div style="color:#666">4차 디자인 크리틱 반영 전후 · 위: v1.33 · 아래: v1.34 · 근거 docs/critique4/30-종합.md</div>'
    for cap, size, text in ROWS:
        b += f'<div class="cap">{cap}</div>'
        for f, tag in (("A", "v1.33"), ("B", "v1.34")):
            b += f'<div class="row"><span class="tag">{tag}</span><div class="t {f}" style="font-size:{size}px">{text}</div></div>'
    return "<!doctype html><meta charset='utf-8'><title>v1.34 전후 비교</title>" + css + b


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    html = OUT / "index.html"; html.write_text(page(), encoding="utf-8")
    subprocess.run([CHROME, "--headless", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
                    f"--screenshot={OUT / 'index.png'}", "--window-size=1800,3400", "--virtual-time-budget=3000",
                    html.as_uri()], check=True, capture_output=True)
    print(html.relative_to(ROOT))

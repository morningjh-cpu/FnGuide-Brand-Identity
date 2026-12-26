"""5차 크리틱 보고서 → out/font-critique/FnGuide-Logotype-v1.34-critique5.html
내용은 docs/critique5/30-종합.md 를 그대로 옮기고 그림을 붙인다. 실행: py -B scripts/critique5/report.py
"""
import html, re, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SRC, OUT = ROOT / "docs/critique5", ROOT / "out/font-critique"
IMG = OUT / "img/critique5"
IMG.mkdir(parents=True, exist_ok=True)
FIGS = {"종합 목록": [("종합/1-깃발", "flag", "T-01 · T-02 — 위 지금, 아래 고친 모습"), ("종합/2-갈린것", "split-a", "T-05 · T-06 — 위 지금, 아래 고친 모습"),
                  ("종합/3-갈린것", "split-b", "T-07 · T-04 — 위 지금, 아래 고친 모습")]}
md = (SRC / "30-종합.md").read_text(encoding="utf-8")


def inline(t):
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", html.escape(t))
    return re.sub(r"`(.+?)`", r"<code>\1</code>", t)


def cell(c):
    for w, k in (("개선 권장(낮음)", "low"), ("개선 권장", "rec"), ("유지", "keep")):
        if c == w: return f'<span class="b {k}">{c}</span>'
    return inline(c)


body, table, ul, title = "", [], [], ""


def flush():
    global body, table, ul
    if table:
        body += '<div class="tw"><table><tr>' + "".join(f"<th>{inline(c)}</th>" for c in table[0]) + "</tr>"
        body += "".join("<tr>" + "".join(f"<td>{cell(c)}</td>" for c in r) + "</tr>" for r in table[2:]) + "</table></div>"
    if ul: body += "<ul>" + "".join(f"<li>{inline(x)}</li>" for x in ul) + "</ul>"
    table, ul = [], []


def figs():
    global body
    for src, name, c in FIGS.get(title, []):
        shutil.copyfile(SRC / f"sample/{src}.png", IMG / f"{name}.png")
        body += f'<figure><a href="img/critique5/{name}.png"><img src="img/critique5/{name}.png" alt="{html.escape(c)}"></a><figcaption>{html.escape(c)}</figcaption></figure>'


for ln in md.splitlines()[1:]:
    if ln.startswith("|"): table.append([c.strip() for c in ln.strip("|").split("|")]); continue
    if ln.startswith("- "): ul.append(ln[2:]); continue
    flush()
    if ln.startswith("## "): figs(); title = ln[3:]; body += f"<h2>{inline(title)}</h2>"
    elif ln.strip(): body += f"<p>{inline(ln)}</p>"
flush(); figs()
(OUT / "FnGuide-Logotype-v1.34-critique5.html").write_text(f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>FnGuide Logotype v1.34 — 5차 디자인 크리틱</title><style>
body{{font-family:Pretendard,"Malgun Gothic",sans-serif;color:#1c1c1c;line-height:1.65;margin:0;word-break:keep-all}}
main{{max-width:1240px;margin:0 auto;padding:56px 24px 96px}}h1{{font-size:32px;line-height:1.3;margin:0 0 16px}}h2{{font-size:22px;margin:56px 0 14px}}
p{{margin:4px 0;color:#444}}li{{margin:6px 0}}.tw{{overflow-x:auto}}table{{border-collapse:collapse;width:100%;min-width:720px;font-size:14px}}
th,td{{text-align:left;vertical-align:top;padding:10px 12px;border-bottom:1px solid #e3e3e3}}th{{background:#f6f6f6;white-space:nowrap}}td:first-child{{white-space:nowrap;font-weight:600}}
code{{font-size:.9em;background:#f3f3f3;padding:1px 5px;border-radius:4px;overflow-wrap:anywhere}}.b{{display:inline-block;white-space:nowrap;padding:2px 9px;border-radius:99px;font-weight:600;font-size:13px}}
.rec{{background:#fff0d9;color:#8a4b00}}.low{{background:#f3f0e6;color:#6b5a2a}}.keep{{background:#e6f2ea;color:#1e6b3a}}
figure{{margin:28px 0}}img{{width:100%;border:1px solid #e3e3e3}}figcaption{{font-size:14px;color:#666;margin-top:6px}}</style></head>
<body><main><h1>FnGuide Logotype v1.34<br>5차 디자인 크리틱</h1>{body}</main></body></html>''', encoding="utf-8", newline="\n")
print("완료")

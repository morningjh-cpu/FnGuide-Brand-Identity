"""4차 크리틱 보고서 만들기 → out/font-critique/FnGuide-Logotype-v1.33-critique4.html
내용은 docs/critique4/30-종합.md 의 표를 그대로 옮기고, 모양은 3차 보고서의 것을 가져온다.
그림은 docs/critique4/img/ 에서 out/font-critique/img/critique4/ 로 복사한다.
실행: py scripts/critique4/report.py
"""
import html, re, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
OUT = ROOT / "out/font-critique"
SRC = ROOT / "docs/critique4"
md = (SRC / "30-종합.md").read_text(encoding="utf-8")
s3 = (OUT / "FnGuide-Logotype-v1.33-critique.html").read_text(encoding="utf-8")
style = s3[s3.index("<style>"):s3.index("</style>")]
style += """
.badge.rec{background:#FFF4E0;color:#9A5B00}.badge.keep{background:#E8F3EC;color:#1E6B3A}
.badge.hold{background:#EEF0F4;color:#4A5468}.badge.drop{background:#F3F3F3;color:#888;text-decoration:line-through}
td:first-child{white-space:nowrap}td{vertical-align:top;font-size:13.5px}td code{font-size:12.5px}
figure img{max-width:100%;border:1px solid #eee}
.fig2{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:800px){.fig2{grid-template-columns:1fr}}
</style>"""

IMG = OUT / "img/critique4"
IMG.mkdir(parents=True, exist_ok=True)
FIGS = [("S-재현.png", "종합하며 다시 그림 — 크롬 64px·24px. stuff·coffee 의 ff 돌기, LATTE·ETF·TAVERN 의 E·L·N 자국, fl 속 l 꼬리 없음, ® 크기, ‰ 폭"),
        ("C-01.png", "S-01 겹친 윤곽 자국 (클로드)"), ("X-01.png", "S-01·S-02 ff·N 의 흰 이음 (코덱스)"),
        ("A-01.png", "S-03·S-04 fi 안 남은 조각, fl 꼬리·높이 (안티그라비티)"), ("C-02.png", "S-02 ff 이음 돌기 (클로드)"),
        ("A-11.png", "S-09 고정폭 숫자 여백 (안티그라비티)"), ("A-05.png", "S-10·S-14·S-15·S-17 기호 (안티그라비티)"),
        ("A-14.png", "S-05·S-21 Index 녹색 대비·가는 획 (안티그라비티)"), ("A-S5.png", "범위 밖 5묶음 확대 (안티그라비티)")]
for f, _ in FIGS:
    shutil.copy(SRC / "img" / f, IMG / f)


def inline(t):
    t = html.escape(t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    return re.sub(r"`(.+?)`", r"<code>\1</code>", t)


def badge(cell):
    for word, cls in (("수정 필요", "must"), ("개선 권장", "rec"), ("확인 보류", "hold"), ("철회", "drop"), ("유지", "keep")):
        plain = cell.replace("**", "")
        if plain.startswith(word):
            return f'<span class="badge {cls}">{html.escape(plain)}</span>'
    return inline(cell)


def section(title):
    """30-종합.md 의 '## title' 부분을 HTML 로 (표·목록·문단)."""
    m = re.search(rf"^## {re.escape(title)}.*?\n(.*?)(?=^## |\Z)", md, re.S | re.M)
    out, rows, lst = [], [], []
    def flush():
        nonlocal rows, lst
        if rows:
            head, body = rows[0], rows[2:]
            t = "<table><tr>" + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr>"
            for r in body:
                t += "<tr>" + "".join(f"<td>{badge(c) if i in (1,) or (title.startswith('3차') and i == 4) or (title.startswith('다시') and i == 3) else inline(c)}</td>" for i, c in enumerate(r)) + "</tr>"
            out.append(t + "</table>"); rows = []
        if lst:
            h, open_sub = "<ul>", False
            for lvl, x in lst:
                if lvl and not open_sub: h = h[:-5] + "<ul>"; open_sub = True
                elif not lvl and open_sub: h += "</ul></li>"; open_sub = False
                h += f"<li>{inline(x)}</li>"
            out.append(h + ("</ul></li>" if open_sub else "") + "</ul>"); lst = []
    for line in m.group(1).splitlines():
        if line.startswith("|"):
            if lst: flush()
            rows.append([c.strip() for c in line.strip().strip("|").split("|")])
        elif re.match(r"\s*(- |\d+\. )", line):
            if rows: flush()
            lst.append((line.startswith(" "), re.sub(r"^\s*(- |\d+\. )", "", line)))
        elif line.strip():
            flush(); out.append(f"<p>{inline(line)}</p>")
    flush()
    return "\n".join(out)


grades = re.findall(r"^\| S-\d+ \| \*?\*?(수정 필요|개선 권장|확인 보류)", md, re.M)
cnt = {g: grades.count(g) for g in ("수정 필요", "개선 권장", "확인 보류")}
figs = "".join(f'<figure><img src="img/critique4/{f}" alt="{html.escape(c)}"><figcaption>{html.escape(c)}</figcaption></figure>' for f, c in FIGS[1:])

body = f"""<body><div class="wrap">
<header>
  <div class="kicker">DESIGN CRITIQUE · 4차 · 2026-12-03</div>
  <h1>FnGuide Logotype v1.33<small>전용서체 4차 디자인 크리틱 — 세 AI 따로 크리틱 + 종합</small></h1>
  <div class="meta">전문가: 타이포그라퍼 · 그래픽 디자이너 · 폰트 디자이너 · 브랜드 전문가 · 참여: 클로드(C, 진행·종합) · 코덱스(X) · 안티그라비티(A) · 이전 보고서: <a href="FnGuide-Logotype-v1.200-critique.html">1차</a> · <a href="FnGuide-Logotype-v1.31-critique.html">2차</a> · <a href="FnGuide-Logotype-v1.33-critique.html">3차</a></div>
</header>
<p class="note" style="margin-top:24px">세 AI가 같은 방법(<code>docs/critique4/03-합의된-방법.md</code>)과 같은 표본으로 서로의 결과를 보지 않고 따로 크리틱했습니다. 클로드가 세 결과를 묶은 뒤, 엇갈리거나 혼자 낸 지적을 <b>같은 방법으로 다시 재고 화면에서 다시 그려</b> 등급을 정했습니다. 등급은 동의 수가 아니라 다시 해 봐도 나타나는지와 쓰임 영향으로 정했습니다. 전문가 4명은 AI가 관점을 나눠 맡은 참고 의견이며, 반영 여부와 수정·최종 검수는 서체 관리자가 합니다. 서체·사이트는 고치지 않았습니다. 원문: <code>docs/critique4/20·21·22</code>, 종합 <code>30-종합.md</code>.</p>

<h2>1. 한눈에 보기</h2>
<div class="summary">
  <div class="stat must"><b>{cnt['수정 필요']}건</b><span>수정 필요 — 모두 합자·겹친 윤곽. 한 번의 정리 작업으로 끝나고 로고 영향이 거의 없음</span></div>
  <div class="stat rec"><b>{cnt['개선 권장']}건</b><span>개선 권장 — 로고 쌍 간격, 숫자·기호, & 곡선, 사용 안내</span></div>
  <div class="stat keep"><b>{cnt['확인 보류']}건</b><span>확인 보류 · 다시 확인해 보니 나타나지 않은 지적 5건은 종합에서 뺌</span></div>
</div>
<h3>먼저 다듬으면 효과가 큰 것</h3>
{section("먼저 다듬으면 효과가 큰 상위 5건")}

<h2>2. 종합 목록</h2>
<p>동의: ● 직접 지적 · ◐ 같은 자리를 다른 말로 · ○ 그 조건을 보았지만 문제를 못 찾음 · – 살펴보지 않음. 재현: ✔ 다시 해 봐도 나타남 · △ 약하게 · ✘ 나타나지 않음</p>
{section("종합 목록")}

<h2>3. 다시 확인해 보니 나타나지 않은 것</h2>
{section("다시 확인해 보니 나타나지 않은 것")}

<h2>4. 3차 범위 밖 5묶음 — 필수 판정</h2>
{section("3차 범위 밖 5묶음 — 필수 판정 종합")}

<h2>5. 모두 유지로 본 것</h2>
{section("모두 유지로 본 것")}

<h2>6. 그림</h2>
<figure><img src="img/critique4/{FIGS[0][0]}" alt=""><figcaption>{html.escape(FIGS[0][1])}</figcaption></figure>
<div class="fig2">{figs}</div>

<h2>7. 세 AI의 차이</h2>
{section("세 AI의 차이 (참고)")}

<h2>8. 반영 고르기</h2>
{section("반영 고르기 (사용자)")}
</div></body></html>"""

page = f'<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FnGuide Logotype 4차 크리틱</title>{style}</head>{body}'
dst = OUT / "FnGuide-Logotype-v1.33-critique4.html"
dst.write_text(page, encoding="utf-8")
print(dst.relative_to(ROOT), cnt)

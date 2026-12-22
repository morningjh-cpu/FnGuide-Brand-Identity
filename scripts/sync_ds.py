"""디자인시스템(WiseReport-DS) 사이트 → 이 저장소 ds/ 로 공개용 사본 복사
원본은 ../Design-System/WiseReport-DS/site/ 다. ds/ 는 고치지 말고 이 도구로만 갱신한다.
옛 ds/ 는 _trash/<날짜>-ds/ 로 옮긴 뒤 새로 복사한다.
실행: py scripts/sync_ds.py
"""
import shutil, subprocess
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT.parent / "Design-System" / "WiseReport-DS" / "site"
DST = ROOT / "ds"
KEEP_DIRS = ("assets", "data")          # *.html 과 함께 복사
assert (SRC / "index.html").exists(), f"DS 사이트를 찾지 못함: {SRC}"

if DST.exists():
    trash = ROOT / "_trash" / f"{datetime.now():%Y-%m-%d-%H%M%S}-ds"
    trash.parent.mkdir(exist_ok=True)
    shutil.move(str(DST), str(trash))
    print("옛 사본 →", trash.relative_to(ROOT))

DST.mkdir()
for f in SRC.glob("*.html"):
    shutil.copy2(f, DST / f.name)
for d in KEEP_DIRS:
    shutil.copytree(SRC / d, DST / d)

commit = subprocess.run(["git", "-C", str(SRC.parent), "log", "-1", "--format=%h %cs"],
                        capture_output=True, text=True).stdout.strip()
(DST / "SOURCE.txt").write_text(f"WiseReport-DS site/ 사본 · 원본 커밋 {commit}\n", encoding="utf-8")
n = sum(1 for p in DST.rglob("*") if p.is_file())
size = sum(p.stat().st_size for p in DST.rglob("*") if p.is_file()) / 1e6
print(f"ds/ : 파일 {n}개 · {size:.1f}MB · 원본 커밋 {commit}")

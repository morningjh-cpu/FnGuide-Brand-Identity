"""서로 확인용: 공통 그림(브라우저 화면) 일부를 확대하고, 간격을 옮겨 본 그림을 만든다. 실행: py -B confirm.py"""
from PIL import Image
import draw
S = draw.ROOT / "docs/critique5/sample/확인"
def crop(f, boxes, name, z=4):
    im = Image.open(S / f).convert("RGB"); cs = [im.crop(b).resize(((b[2]-b[0])*z, (b[3]-b[1])*z), Image.NEAREST) for b in boxes]
    o = Image.new("RGB", (max(c.width for c in cs), sum(c.height + 10 for c in cs)), "white"); y = 0
    for c in cs: o.paste(c, (0, y)); y += c.height + 10
    o.save(draw.IMG / f"{name}.png")
crop("Q01-Q04.png", [(38, 895, 540, 950), (38, 945, 540, 1030), (38, 1230, 540, 1285), (38, 1280, 640, 1365)], "C-Q03-04", 3)
crop("Q05-Q08.png", [(38, 65, 390, 150), (38, 565, 400, 610), (38, 615, 750, 695), (38, 900, 715, 945), (38, 950, 715, 1020)], "C-Q05-07", 3)
z = {"ty": 15, "qu": 15, "ru": 15, "rv": 15, "XI": 15, "YI": 15, "VI": 15, "WI": 15}
w = [("36px", "Equity Liquidity Service Curve", 36, 3), ("120px", "Liquidity Service truly", 120, 1), ("36px", "FIXED AXIS YIELD VISION", 36, 3), ("120px", "FIXED AXIS YIELD", 120, 1)]
draw.sheet("C-Q고치면", [r for c, t, s, k in w for r in ((f"지금 {c}", t, s, None, k), (f"보기 +15 {c}", t, s, z, k))])

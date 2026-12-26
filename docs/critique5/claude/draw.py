"""실제 크기 그림. 줄마다 (설명, 글, 크기px, {글자쌍: 더할 간격}, 배율). 하르프버즈로 짠 자리에 Pillow 로 4배 크게 그린 뒤 줄인다.
실행: py draw.py → ../img/"""
from PIL import Image, ImageDraw, ImageFont
from spacing import Font, FONTS, ROOT
IMG = ROOT / "docs/critique5/img"; CAP = ImageFont.truetype("C:/Windows/Fonts/malgun.ttf", 13)
fonts = {}
def text(t, size, adj=None, ver="Fn1.34", fg="#111", bg="#fff"):
    f = fonts.setdefault(ver, Font(FONTS[ver])); S = 4; pf = ImageFont.truetype(f.path, size * S)
    gl, w = f.shape(t); im = Image.new("RGB", (int(w * size * S / 1000) + size * S, int(size * S * 1.25)), bg); d = ImageDraw.Draw(im)
    names = {}; extra = 0; prev = None
    for g, x, c in gl:
        nxt = [k for _, _, k in gl if k > c]; ch = t[c:nxt[0] if nxt else len(t)]
        if adj and prev is not None and prev + ch[0] in adj: extra += adj[prev + ch[0]]
        px = (x + extra) * size * S / 1000 + size * S * .1
        if len(ch) == 1: d.text((px, size * S * .95), ch, font=pf, fill=fg, anchor="ls")
        else:
            for p in glyph(f, g, px, size * S): d.polygon(p, fill=fg)
        prev = ch[-1]
    return im.resize((im.width // S, im.height // S), Image.LANCZOS)
def glyph(f, g, px, s):
    out = []
    for p in f.polys(g): out.append([(px + x / f.k * s / 1000, s * .95 - y / f.k * s / 1000) for x, y in p])
    return out
def sheet(name, rows):
    ims = []
    for cap, t, size, adj, zoom, *kw in rows:
        i = text(t, size, adj, **(kw[0] if kw else {}))
        if zoom > 1: i = i.resize((i.width * zoom, i.height * zoom), Image.NEAREST)
        ims.append((cap, i))
    W = max(i.width for _, i in ims) + 20; H = sum(i.height + 20 for _, i in ims) + 10
    s = Image.new("RGB", (W, H), "#fff"); d = ImageDraw.Draw(s); y = 5
    for cap, i in ims: d.text((10, y), cap, font=CAP, fill="#777"); s.paste(i, (10, y + 18)); y += i.height + 20
    s.save(IMG / f"{name}.png"); print(name, s.size)
if __name__ == "__main__":
    F = {"FO": 45, "FC": 45, "FQ": 45}; E = {"EC": 25, "EO": 25, "EG": 25}; T = {"ty": 15, "qu": 15}; R = {"ru": 15, "ti": 10}
    sheet("C-01", [("지금 72px", "PLATFORM  FORECAST  FOCUS  PFGuide", 72, None, 1), ("보기: F–O·F–C 만 +45", "PLATFORM  FORECAST  FOCUS  PFGuide", 72, F, 1),
                   ("지금 120px", "PLATFORM FOCUS", 120, None, 1), ("보기 +45", "PLATFORM FOCUS", 120, F, 1)])
    w = "Security  Equity  Liquidity  Volatility  Commodity"
    sheet("C-02", [("지금 36px", w, 36, None, 1), ("보기: t–y·q–u +15", w, 36, T, 1), ("지금 36px 를 3배 확대", "Equity Liquidity", 36, None, 3), ("보기 36px 를 3배 확대", "Equity Liquidity", 36, T, 3),
                   ("지금 120px", "Equity Liquidity", 120, None, 1), ("보기 120px", "Equity Liquidity", 120, T, 1)])
    sheet("C-03", [("120px", "H1 I1 11 2011 KOSPI 100 14 41", 120, None, 1), ("72px", "Top 10 Funds  11.7%  Q1 2011", 72, None, 1), ("36px", "Top 10 Funds  11.7%  Q1 2011", 36, None, 1), ("240px", "H1 I1 104", 240, None, 1)])
    w = "SECTOR  ECONOMY  TECHNOLOGY  RESEARCH"
    sheet("C-04", [("지금 72px", w, 72, None, 1), ("보기: E–C·E–O·E–G +25", w, 72, E, 1), ("지금 120px", "SECTOR ECONOMY", 120, None, 1), ("보기 +25", "SECTOR ECONOMY", 120, E, 1)])
    sheet("C-05", [("240px", "FX TAX EXPORT", 240, None, 1), ("700px 로 그린 X Y V W", "XYVW", 700, None, 1)])
    sheet("C-06", [("지금: 대문자 높이 24px 를 4배 확대", "FnSpectrum QuantiWise", 34, None, 4), ("보기: r–u +15, t–i +10", "FnSpectrum QuantiWise", 34, R, 4), ("지금 대문자 높이 120px", "FnSpectrum QuantiWise", 171, None, 1)])
    sheet("C-07", [("대문자 높이 24px 를 4배 확대", "FnAPI FnAIMS FnIndex", 34, None, 4), ("대문자 높이 24px", "FnAPI  FnAIMS  FnIndex  WiseIndex  FnAI", 34, None, 1), ("대문자 높이 100px", "FnAPI  FnAI  All Index", 143, None, 1)])
    sheet("C-08", [("지어낸 이름 100px", "FnTrade FnWallet FnYield FnKorea", 100, None, 1), ("", "FnESG FnKYC FnBond FnCredit FnMTS", 100, None, 1), ("", "TaxGuide ValueWise FnETF FnFocus FnJoin", 100, None, 1)])

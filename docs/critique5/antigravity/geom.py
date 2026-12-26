"""matplotlib 없이 fontTools + uharfbuzz 로 글리프 윤곽을 폴리곤으로 평탄화하는 공통 유틸"""
import os
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..")).replace("\\", "/") + "/"
_HOME = os.path.expanduser("~").replace("\\", "/")
UF = _HOME + "/AppData/Local/Microsoft/Windows/Fonts/"
SF = "C:/Windows/Fonts/"

FONTS = {
    "FnGuide v1.34": ROOT + "out/font-update/v1.34/fonts/FnGuideLogotype-Regular.otf",
    "FnGuide v1.33": ROOT + "out/font-update/v1.33/fonts/FnGuideLogotype-Regular.otf",
    "FnGuide (logo)": ROOT + "out/font-update/logo-font/FnGuideLogotype-Regular.otf",
    "Helvetica Neue Medium": UF + "HelveticaNeue-Medium.otf",
    "Avenir Next Demi": UF + "AvenirNextLTPro-Demi.otf",
    "Futura Medium": SF + "Futura Medium.otf",
    "DIN Medium": SF + "DIN Medium.otf",
    "Inter Medium": UF + "Inter_18pt-Medium.ttf",
    "Rotis Semi Sans Bold": UF + "RotisSemiSansStd-Bold.otf",
    "Candara Bold": SF + "Candarab.ttf",
}


class _PolyPen(BasePen):
    """베지어 곡선을 N분할 직선 폴리곤 목록으로 변환"""
    def __init__(self, gs, steps=24):
        super().__init__(gs)
        self.steps = steps
        self.polys = []
        self._cur = None
        self._pt = (0.0, 0.0)

    def _moveTo(self, p):
        if self._cur and len(self._cur) > 1:
            self.polys.append(self._cur)
        self._cur = [p]
        self._pt = p

    def _lineTo(self, p):
        if self._cur is None:
            self._cur = [p]
        else:
            self._cur.append(p)
        self._pt = p

    def _curveToOne(self, p1, p2, p3):
        x0, y0 = self._pt
        x1, y1 = p1
        x2, y2 = p2
        x3, y3 = p3
        n = self.steps
        for i in range(1, n + 1):
            t = i / n
            mt = 1.0 - t
            x = mt**3 * x0 + 3 * mt**2 * t * x1 + 3 * mt * t**2 * x2 + t**3 * x3
            y = mt**3 * y0 + 3 * mt**2 * t * y1 + 3 * mt * t**2 * y2 + t**3 * y3
            self._cur.append((x, y))
        self._pt = p3

    def _qCurveToOne(self, p1, p2):
        x0, y0 = self._pt
        x1, y1 = p1
        x2, y2 = p2
        n = self.steps
        for i in range(1, n + 1):
            t = i / n
            mt = 1.0 - t
            x = mt**2 * x0 + 2 * mt * t * x1 + t**2 * x2
            y = mt**2 * y0 + 2 * mt * t * y1 + t**2 * y2
            self._cur.append((x, y))
        self._pt = p2

    def _closePath(self):
        if self._cur:
            if self._cur[0] != self._cur[-1]:
                self._cur.append(self._cur[0])
            self.polys.append(self._cur)
            self._cur = None

    _endPath = _closePath


class FontObj:
    def __init__(self, path):
        self.file = path
        self.tt = TTFont(path)
        self.gs = self.tt.getGlyphSet()
        self.upm = self.tt["head"].unitsPerEm
        blob = hb.Blob.from_file_path(path)
        self.hbf = hb.Font(hb.Face(blob))
        self.order = self.tt.getGlyphOrder()
        self._poly_cache = {}

    def shape(self, text, features=None):
        buf = hb.Buffer()
        buf.add_str(text)
        buf.guess_segment_properties()
        hb.shape(self.hbf, buf, features or {"kern": True, "liga": True})
        out, x = [], 0
        for i, p in zip(buf.glyph_infos, buf.glyph_positions):
            out.append((self.order[i.codepoint], x + p.x_offset, p.y_offset))
            x += p.x_advance
        return out, x

    def polys(self, gname, steps=24):
        key = (gname, steps)
        if key not in self._poly_cache:
            pen = _PolyPen(self.gs, steps=steps)
            self.gs[gname].draw(pen)
            self._poly_cache[key] = pen.polys
        return self._poly_cache[key]


def scan_x_at_y(polys, y):
    xs = []
    for poly in polys:
        for (x1, y1), (x2, y2) in zip(poly, poly[1:]):
            if (y1 <= y < y2) or (y2 <= y < y1):
                xs.append(x1 + (y - y1) * (x2 - x1) / (y2 - y1))
    xs.sort()
    return xs


def scan_y_at_x(polys, x):
    ys = []
    for poly in polys:
        for (x1, y1), (x2, y2) in zip(poly, poly[1:]):
            if (x1 <= x < x2) or (x2 <= x < x1):
                ys.append(y1 + (x - x1) * (y2 - y1) / (x2 - x1))
    ys.sort()
    return ys

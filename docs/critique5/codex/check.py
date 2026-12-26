from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageFont
from pathlib import Path
from fontTools.ttLib import TTFont
import uharfbuzz as hb
from functools import lru_cache
uf=Path('C:/Windows/Fonts')
FONTS={'Arial':uf/'arial.ttf','Segoe UI':uf/'segoeui.ttf','FnGuide v1.33':'out/font-update/v1.33/fonts/FnGuideLogotype-Regular.otf'}
class F:
 def __init__(self,p):
  self.tt=TTFont(p)
  self.upm=self.tt['head'].unitsPerEm
  self.h=hb.Font(hb.Face(Path(p).read_bytes()))
  self.scale=700/self.tt['OS/2'].sCapHeight
  from io import BytesIO
  raw=BytesIO()
  if 'f_t' in self.tt.getGlyphOrder():
   for table in self.tt['cmap'].tables:
    if table.isUnicode(): table.cmap[0xe000]='f_t'
  self.tt.save(raw)
  self.font=ImageFont.truetype(BytesIO(raw.getvalue()),round(self.upm*self.scale))
 def shape(self,t):
  b=hb.Buffer();b.add_str(t);b.guess_segment_properties();hb.shape(self.h,b)
  return [(self.tt.getGlyphName(i.codepoint),j.x_advance) for i,j in zip(b.glyph_infos,b.glyph_positions)]
 @lru_cache(None)
 def rows(self,t):
  m,offset=self.font.getmask2(t,anchor='ls')
  im=Image.frombytes('L',m.size,bytes(m)).point(lambda x:255 if x>=128 else 0)
  return [im.crop((0,-offset[1]-y-1,im.width,-offset[1]-y)).getbbox() for y in range(2,700,5)],offset[0]
def pair(f,t,cap):
 a,b=t[:-1],t[-1]
 A,x=f.rows(chr(0xe000) if a=='ft' and f.shape(t)[0][0]=='f_t' else a);B,y=f.rows(b)
 dx=sum(w for g,w in f.shape(t)[:-1])*f.scale+y-x
 ds=[dx+r[0]-l[2] if l and r else 400 for l,r in zip(A,B)]
 return min(ds),0,sum(min(d,400) for d in ds)/len(ds)
FONTS['new']=FONTS['FnGuide v1.33'].replace('1.33','1.34')
def measure(name):
 f=F(FONTS[name])
 out=[name]
 for t in 'nH aG dG yG nG oG Cr qu fty ru ty 11 nT nW nY KY AI FG ES PI e. .c iW dV lW fa fe °C ₩1'.split():
  if not all(ord(c) in f.tt.getBestCmap() for c in t):continue
  mn,md,av=pair(f,t,700)
  out.append(f'{t} {mn:.0f}/{av:.0f}')
 if name=='new':
  for t in 'H1Iln023456789':
   out.append(str((t,f.h.get_glyph_extents(f.tt.getGlyphID(f.shape(t)[0][0])),f.rows(t)[0][60],str(list(f.font.getmask(t).size)))))
  for t in ['fty','qu','ru','Cr','fl','ffl']:out.append(str(f.shape(t)))
 return ' '.join(out)
def crop():
 base=Path('docs/critique5')
 im=Image.open(next((base/'sample/나중에').glob('9*.png')))
 for i,box in enumerate([(20,65,1600,425),(20,470,1420,800),(20,880,1450,1020),(20,1100,1270,1430),(20,1490,1700,1970)],1):
  im.crop(box).save(base/f'img/X-{i:02}.png')
if __name__=='__main__':
 with ProcessPoolExecutor(5) as pool:
  job=pool.submit(crop)
  for row in pool.map(measure,['new','FnGuide v1.33','Arial','Segoe UI']):print(row)
  job.result()

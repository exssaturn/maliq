from pathlib import Path
import json,io,os
from PIL import Image,ImageDraw,ImageFont
import pymupdf
root=Path(__file__).resolve().parents[1];vs=json.loads((root/'src/data/outcome-visuals.json').read_text())
font_dir=Path(os.environ.get('MALIQ_FONT_DIR','/usr/share/fonts/truetype/dejavu'))
for name in ['DejaVuSerif.ttf','DejaVuSans.ttf']:
 if not (font_dir/name).is_file():raise SystemExit('Set MALIQ_FONT_DIR to a directory containing DejaVuSerif.ttf and DejaVuSans.ttf. See docs/handover/OPERATIONS.md.')
def font(size,serif=False):return ImageFont.truetype(str(font_dir/('DejaVuSerif.ttf' if serif else 'DejaVuSans.ttf')),size)
def text(draw,txt,y,size,serif=False,color='#eee9da',width=850):
 f=font(size,serif);lines=[];line=''
 for w in txt.split():
  test=(line+' '+w).strip()
  if draw.textlength(test,font=f)>width and line:lines.append(line);line=w
  else:line=test
 if line:lines.append(line)
 for line in lines:draw.text((540,y),line,font=f,fill=color,anchor='mt');y+=size+14
 return y
for lang in ['en','bm']:
 loc=json.loads((root/f'src/data/locales/{lang}.json').read_text());ui=loc['ui']
 for v in vs:
  a=loc['archetypes'][v['archetype']];im=Image.new('RGB',(1080,1920),'#0b1018');d=ImageDraw.Draw(im)
  d.rounded_rectangle((45,210,1035,1700),radius=220,outline='#354657',width=2);d.line((120,390,960,390),fill='#53616d',width=2)
  text(d,ui['artist'],275,39);text(d,ui['eyebrow'],340,23,color='#daa459');assert text(d,a['name'],445,69,True)<660
  doc=pymupdf.open(stream=(root/f'public/assets/motifs/{v["archetype"]}.svg').read_bytes(),filetype='svg');pdf=pymupdf.open('pdf',doc.convert_to_pdf());pix=pdf[0].get_pixmap(matrix=pymupdf.Matrix(1.8,1.8),alpha=True);motif=Image.open(io.BytesIO(pix.tobytes('png')));im.paste(motif,((1080-motif.width)//2,665),motif);d=ImageDraw.Draw(im)
  text(d,ui['reveal'],1090,25,color='#daa459');assert text(d,a['song'],1140,54,True)<1260;assert text(d,a['share'],1270,34,width=840)<1460
  text(d,ui['eventName'],1475,32,True);text(d,ui['cardCTA'],1590,25,color='#daa459')
  output=f'assets/share/{v["slug"]}-{lang}-1080x1920.png';im.save(root/'public'/output,optimize=True);v.setdefault('shareOutputs',{})[lang]=output
(root/'src/data/outcome-visuals.json').write_text(json.dumps(vs,ensure_ascii=False,indent=2)+'\n')
print('16 localized cards created, established motifs unchanged.')

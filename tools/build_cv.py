"""Rebuild the CV: python tools/build_cv.py (requires reportlab)."""
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT = Path(__file__).resolve().parents[1]
fonts = Path('C:/Windows/Fonts')
if (fonts / 'georgia.ttf').exists():
    pdfmetrics.registerFont(TTFont('CVSerif', str(fonts/'georgia.ttf')))
    pdfmetrics.registerFont(TTFont('CVSerifBold', str(fonts/'georgiab.ttf')))
    regular, bold = 'CVSerif', 'CVSerifBold'
else:
    regular, bold = 'Times-Roman', 'Times-Bold'
styles = {
 'body': ParagraphStyle('body', fontName=regular,fontSize=9.4,leading=13.1,spaceAfter=5,textColor=HexColor('#242421')),
 'name': ParagraphStyle('name',fontName=regular,fontSize=25,leading=30,spaceAfter=9),
 'section': ParagraphStyle('section',fontName=bold,fontSize=11,leading=15,spaceBefore=14,spaceAfter=8,textColor=HexColor('#455753'),keepWithNext=True),
 'item': ParagraphStyle('item',fontName=bold,fontSize=9.4,leading=13.1,spaceBefore=5,spaceAfter=3,keepWithNext=True),
}
output = ROOT/'files/PDFs/Alberto_Avila_Jimenez_CV.pdf'
doc = SimpleDocTemplate(str(output),pagesize=(612,792),rightMargin=48,leftMargin=48,topMargin=40,bottomMargin=42,title='Alberto Y. Avila Jiménez - Curriculum Vitae',author='Alberto Y. Avila Jiménez')
flow=[]
for raw in (ROOT/'files/cv/Alberto_Avila_Jimenez_CV.md').read_text(encoding='utf-8-sig').splitlines():
    line=raw.strip()
    if not line: continue
    if line=='---pagebreak---': flow.append(PageBreak()); continue
    kind='body'
    for prefix,key in [('### ','item'),('## ','section'),('# ','name')]:
        if line.startswith(prefix): kind=key; line=line[len(prefix):]; break
    flow.append(Paragraph(escape(line),styles[kind]))
def footer(canvas, doc):
    canvas.setStrokeColor(HexColor('#d3d4ce'));canvas.line(48,33,564,33)
    canvas.setFont(regular,8);canvas.setFillColor(HexColor('#63645d'))
    canvas.drawString(48,21,'Alberto Y. Avila Jiménez | Curriculum Vitae')
    canvas.drawRightString(564,21,str(doc.page))
doc.build(flow,onFirstPage=footer,onLaterPages=footer)
print(output)

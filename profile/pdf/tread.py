# Cuts every tire photo the same way: a tread close-up of one shape, so patterns can be compared.
# Numbers are the left edge, vertical centre and width of the cut, in thousandths of the photo's longer side.
import math, os, subprocess, io, sys
from PIL import Image, ImageOps
CUT = {
 'as868': (60, 640, 480), 'as858': (18, 420, 184), 'cm958': (60, 560, 480), 'cr926-plus': (10, 420, 200), 'cb972': (85, 560, 430), 'az601': (20, 480, 270), 'cb332': (60, 480, 520), 'cm988': (20, 500, 300), 'ez377': (50, 560, 480), 'cl891': (50, 560, 460), 'r8037': (40, 610, 420), 'm8087': (50, 610, 430),
 'm9097': (40, 610, 420), 'r9037': (40, 610, 420), 'cr952': (40, 610, 450), 'cl728': (100, 580, 640), 'cb760': (30, 500, 370), 'cb771': (35, 500, 290), 'cb981': (40, 600, 440), 'mr881': (330, 380, 330), 'mx882': (120, 500, 640), 'ms405': (30, 480, 430), 'ms330': (60, 540, 430), 'ms301': (55, 500, 420), 'ms905': (50, 530, 380), 'ms938': (40, 520, 480),
 'ah51': (20, 480, 300), 'ah35': (20, 480, 290), 'am09': (20, 480, 300), 'dm04': (25, 480, 290), 'dynapro-mt2-rt05': (30, 480, 350), 'dynapro-mt-rt03': (90, 380, 440), 'dynapro-at2-xtreme-rf12': (25, 480, 330), 'vantra-lt-ra18': (20, 480, 310), 'ah30': (20, 480, 290), 'sp343': (20, 480, 300), 'sp320': (15, 480, 280), 'sp571': (15, 480, 290),
 'grandtrek-mt2': (30, 480, 370), 'grandtrek-at5': (25, 480, 340), 'sp-lt-5': (25, 480, 330), 'dunlop-dr2': (20, 480, 330), 'dunlop-rm9': (20, 480, 290), 'dunlop-le': (20, 480, 340), 'grandtrek-at22': (25, 480, 310), 'falken-wildpeak-at3wa': (20, 460, 330), 'hankook-dynapro-ht': (175, 460, 320), 'hankook-dynapro-at2': (165, 460, 330), 'michelin-agilis-3': (25, 480, 300), 'michelin-xcd-2': (25, 480, 300),
}
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, '../assets/pdf/tread'); os.makedirs(out, exist_ok=True); W, H = 330, 300; TONE = 108; REF = 'origin/claude/bold-keller-gf3rop'
def source(k):
    # the website keeps some photos larger than the deck does
    r = subprocess.run(['git', 'show', f'{REF}:src/assets/img/products/tires/{k}.webp'], capture_output=True, cwd=here)
    small = Image.open(os.path.join(here, '../assets/img', f'p-{k}.webp')).convert('RGBA')
    if r.returncode: return small
    m = Image.open(io.BytesIO(r.stdout)).convert('RGBA'); box = m.getchannel('A').point(lambda a: 255 if a > 10 else 0).getbbox(); m = m.crop(box)
    return m if abs(m.width / m.height - small.width / small.height) < .02 and max(m.size) > max(small.size) else small
for k, (x, y, w) in CUT.items():
    m = source(k); s = max(m.size) / 1000; h = w * H / W; box = [x * s, (y - h / 2) * s, (x + w) * s, (y + h / 2) * s]
    if box[3] > m.height: box[1] -= box[3] - m.height; box[3] = m.height
    if box[1] < 0: box[3] -= box[1]; box[1] = 0
    c = m.crop([round(v) for v in box]); bg = Image.new('RGBA', c.size, (40, 41, 43, 255)); bg.alpha_composite(c)
    g = ImageOps.autocontrast(bg.convert('L').resize((W, H), Image.LANCZOS), cutoff=(1, 1)); mean = sum(g.histogram()[i] * i for i in range(256)) / (W * H); e = math.log(TONE / 255) / math.log(max(mean, 1) / 255)
    g = g.point([round(236 * (i / 255) ** e) for i in range(256)]); g.save(os.path.join(out, k + '.jpg'), quality=84)
print(len(CUT), 'treads')

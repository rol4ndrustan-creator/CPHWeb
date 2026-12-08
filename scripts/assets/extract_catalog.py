"""Extract product cut-outs from the CPH catalogue PDF (Katalog CPH.pdf).

Usage: python3 -I scripts/assets/extract_catalog.py <katalog.pdf> <out-dir>
Image ids are "<pdf page>-<n>", n counting qualifying images on that page in
PyMuPDF get_image_info order (xref>0, 150px+ on both sides, <=1200px wide,
<=450pt wide on the page). The map below was checked by eye against each page.
"""
import sys, pymupdf
from PIL import Image

MAP = {
 'tires/ah51':'5-0','tires/ah35':'6-0','tires/am09':'7-0','tires/dm04':'8-0',
 'tires/cm958':'9-0','tires/as868':'9-1','tires/cr926':'15-0','tires/cb972':'9-3','tires/as858':'13-1',
 'tires/az601':'9-6','tires/cl728':'9-8','tires/r8037':'10-1','tires/cl891':'10-2','tires/m8087':'10-3',
 'tires/r9037':'10-4','tires/m9097':'10-5','tires/cr952':'10-6','tires/cb332':'10-7','tires/cm988':'10-8',
 'tires/ez377':'10-9','tires/sp343':'20-0','tires/sp320':'20-1','tires/sp571':'20-2',
 'tires/asr35':'21-0','tires/neo-mine-g':'21-2','tires/neo-agc23':'21-3',
 'tires/ms405':'22-4','tires/ms330':'22-3','tires/ms301':'22-5','tires/ms401':'22-2','tires/ms905':'22-1','tires/ms938':'22-6',
 'lube/dte10':'26-4','lube/dte20':'26-5','lube/nuto-h':'26-6','lube/mobilgear-600xp':'29-2','lube/mobilgear-ep':'29-3',
 'lube/shc-gear':'29-4','lube/shc-600':'29-5','lube/delvac1':'33-2','lube/delvac-modern':'33-3','lube/delvac-legend':'34-2',
 'lube/dte700':'36-2','lube/dte-named':'36-3','lube/jenbacher':'38-2','lube/pegasus1107':'38-3','lube/pegasus1005':'38-4',
 'lube/rarus':'41-2','lube/vacuoline':'41-3','lube/vactra':'41-4','grease/xhp':'44-1','grease/mobilux':'44-2',
 'grease/mobilith':'44-3','grease/polyrex':'44-4','grease/champoil-hl':'47-1','grease/wheel-power':'47-2',
 'bat/incoe-premium':'50-0','bat/incoe-mf':'50-1','bat/incoe-hybrid':'50-2','bat/gs-premium':'50-3','bat/gs-mf':'50-4','bat/gs-hybrid':'50-5',
 'logo/gs-astra':'50-6','logo/incoe':'50-7','logo/aeolus':'4-0','logo/westlake':'9-7','logo/maxam':'22-7','logo/exxonmobil':'26-2',
}

def pix_for(doc, pn, k):
    pg = doc[pn - 1]; i = 0
    for info in pg.get_image_info(xrefs=True):
        x = info['xref']; w, h = info['width'], info['height']; b = info['bbox']
        if x == 0 or w < 150 or h < 150 or w > 1200 or (b[2] - b[0]) > 450: continue
        if i == k:
            pm = pymupdf.Pixmap(doc, x)
            sm = doc.xref_get_key(x, 'SMask')
            if pm.colorspace and pm.colorspace.n != 3: pm = pymupdf.Pixmap(pymupdf.csRGB, pm)
            if sm[0] == 'xref' and pm.alpha == 0:
                mask = pymupdf.Pixmap(doc, int(sm[1].split()[0]))
                if (mask.width, mask.height) == (pm.width, pm.height): pm = pymupdf.Pixmap(pm, mask)
            return pm
        i += 1
    raise KeyError(f'{pn}-{k}')

def main(src, out):
    import os
    doc = pymupdf.open(src)
    for key, ref in MAP.items():
        pn, k = map(int, ref.split('-'))
        pm = pix_for(doc, pn, k)
        im = Image.frombytes('RGBA' if pm.alpha else 'RGB', (pm.width, pm.height), pm.samples)
        if im.mode == 'RGBA':
            bb = im.split()[3].point(lambda a: 255 if a > 8 else 0).getbbox()
            if bb: im = im.crop(bb)
        im.thumbnail((900, 900))
        p = os.path.join(out, key + '.webp'); os.makedirs(os.path.dirname(p), exist_ok=True)
        im.save(p, 'WEBP', quality=84, method=6)
        print(key, im.size)

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])

"""Trims and resizes the images listed by sync.mjs into assets/img/*.webp. Needs Pillow."""
import json, os, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageChops
tmp = sys.argv[1]; here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'assets/img'); os.makedirs(out, exist_ok=True)
images = json.load(open(os.path.join(tmp, 'images.json')))
for f in os.listdir(out):
    if f.endswith('.webp') and f[:-5] not in images: os.remove(os.path.join(out, f))
def one(it):
    k, v = it; im = Image.open(os.path.join(here, v['local']) if 'local' in v else os.path.join(tmp, 'src/assets/img', v['src']))
    im = im.convert('RGBA' if 'A' in im.getbands() or im.mode == 'P' else 'RGB')
    if v.get('cut'): im = im.crop((0, 0, int(im.width * v['cut']), im.height))
    if k[0] in 'pvbc':  # cut-outs and logos: remove empty margins
        box = im.getchannel('A').point(lambda a: 255 if a > 10 else 0).getbbox() if im.mode == 'RGBA' else None
        if box: im = im.crop(box)
        if k[0] in 'bc' or im.mode == 'RGB':
            rgb = Image.new('RGB', im.size, 'white'); rgb.paste(im, mask=im.getchannel('A') if im.mode == 'RGBA' else None)
            box = ImageChops.difference(rgb, Image.new('RGB', im.size, 'white')).convert('L').point(lambda a: 255 if a > 18 else 0).getbbox()
            if box: im = im.crop(box)
    im.thumbnail((v['w'], v['w']), Image.LANCZOS); im.save(os.path.join(out, k + '.webp'), quality=80, method=4)
with ThreadPoolExecutor(8) as ex: list(ex.map(one, images.items()))
print(len(images), 'images', round(sum(os.path.getsize(os.path.join(out, f)) for f in os.listdir(out)) / 1e6, 1), 'MB')

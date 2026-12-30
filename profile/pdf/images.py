# Turns the deck's photos into small JPEGs on white. JPEG keeps the PDF light: the browser would store WebP uncompressed.
import json, sys, base64, io, os
from PIL import Image
jobs, out = json.load(open(sys.argv[1])), {}
for key, j in jobs.items():
    m = Image.open(j['src']).convert('RGBA'); bg = Image.new('RGBA', m.size, tuple(j.get('bg', [255, 255, 255])) + (255,)); bg.alpha_composite(m); m = bg.convert('RGB')
    if m.width > j['w']: m = m.resize((j['w'], round(m.height * j['w'] / m.width)), Image.LANCZOS)
    if j.get('h') and m.height > j['h']: m = m.resize((round(m.width * j['h'] / m.height), j['h']), Image.LANCZOS)
    b = io.BytesIO(); m.save(b, 'JPEG', quality=j.get('q', 80), optimize=True, progressive=True); out[key] = 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()
json.dump(out, open(sys.argv[2], 'w'))

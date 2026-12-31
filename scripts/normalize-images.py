#!/usr/bin/env python3
"""Put every industrial product image on the same square canvas.

Cut-outs (RGBA) are trimmed to their visible pixels, scaled to fit the same box
and set on a shared baseline, so cards show products at one size. Photos with a
plain white background get that background removed first. Real field photos
(no plain background) are cropped to a square instead.

Usage: python3 scripts/normalize-images.py [files...]   (default: all product images)
Idempotent: running it twice gives the same files.
"""
import sys, glob
from PIL import Image, ImageChops, ImageDraw

SIZE = 720            # canvas, px
BOX_W, BOX_H = .86, .84   # largest share of the canvas the product may take
BASE = .93            # bottom edge of the product (share of canvas height)

def white_to_alpha(im):
    """Flood-fill near-white from the corners and make it transparent. None if no plain background."""
    rgb = im.convert('RGB')
    w, h = rgb.size
    corners = [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]
    if sum(1 for c in corners if min(rgb.getpixel(c)) > 235) < 3:
        return None
    mask = Image.new('L', (w + 2, h + 2), 0)
    seed = rgb.copy()
    for c in corners:
        if min(seed.getpixel(c)) > 235:
            ImageDraw.floodfill(seed, c, (255, 0, 255), thresh=28)
    r, g, b = seed.split()
    m = Image.merge('RGB', (r, g, b)).point(lambda v: v)
    alpha = Image.eval(ImageChops.difference(seed, Image.new('RGB', seed.size, (255, 0, 255))).convert('L'), lambda v: 255 if v > 0 else 0)
    out = rgb.convert('RGBA'); out.putalpha(alpha)
    return out

def runs(counts, min_share):
    """Span of the widest run of non-empty lines; thin runs split off by a gap are dropped."""
    spans, start = [], None
    for i, c in enumerate(counts + [0]):
        if c and start is None: start = i
        if not c and start is not None: spans.append((start, i)); start = None
    keep = [sp for sp in spans if sp[1] - sp[0] >= len(counts) * min_share]
    return (keep[0][0], keep[-1][1]) if keep else (0, len(counts))

def trim(im):
    """Crop to visible pixels, dropping faint haze and thin stray lines along the edges."""
    a = im.getchannel('A').point(lambda v: 255 if v > 40 else 0)
    im.putalpha(ImageChops.multiply(im.getchannel('A'), a))
    w, h = a.size
    l, r = runs([1 if a.crop((x, 0, x + 1, h)).getbbox() else 0 for x in range(w)], .03)
    t, b = runs([1 if a.crop((0, y, w, y + 1)).getbbox() else 0 for y in range(h)], .03)
    im, a = im.crop((l, t, r, b)), a.crop((l, t, r, b))
    im, a = im.crop(a.getbbox()), a.crop(a.getbbox())
    w, h = a.size
    px = a.load()
    col = lambda x: sum(1 for y in range(0, h, 2) if px[x, y])
    row = lambda y: sum(1 for x in range(0, w, 2) if px[x, y])
    l, r, t, b = 0, w, 0, h
    while r - l > 10 and col(l) < h * .03: l += 1
    while r - l > 10 and col(r - 1) < h * .03: r -= 1
    while b - t > 10 and row(t) < w * .03: t += 1
    while b - t > 10 and row(b - 1) < w * .03: b -= 1
    return im.crop((l, t, r, b))

def fit(im):
    im = trim(im)
    # a cut-out that still carries its white studio box: clear the box too
    w, h = im.size
    opaque = sum(1 for c in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)] if im.getpixel(c)[3] > 200)
    cut = white_to_alpha(im) if opaque >= 3 else None
    if cut is not None:
        a = ImageChops.darker(im.getchannel('A'), cut.getchannel('A'))
        im.putalpha(a)
        im = trim(im)
    w, h = im.size
    k = min(SIZE * BOX_W / w, SIZE * BOX_H / h)
    im = im.resize((max(1, round(w * k)), max(1, round(h * k))), Image.LANCZOS)
    cv = Image.new('RGBA', (SIZE, SIZE), (0, 0, 0, 0))
    x = (SIZE - im.width) // 2
    y = round(SIZE * BASE) - im.height
    cv.alpha_composite(im, (x, max(0, y)))
    return cv

def square_photo(im):
    w, h = im.size; s = min(w, h)
    im = im.convert('RGB').crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s))
    return im.resize((SIZE, SIZE), Image.LANCZOS)

def run(f):
    im = Image.open(f)
    if im.mode != 'RGBA':
        cut = white_to_alpha(im)
        out = fit(cut) if cut is not None else square_photo(im)
        kind = 'cut' if cut is not None else 'photo'
    else:
        out, kind = fit(im), 'cut'
    out.save(f, 'WEBP', quality=88, method=6)
    return kind

if __name__ == '__main__':
    files = sys.argv[1:] or sorted(glob.glob('src/assets/img/products/*/*.webp'))
    for f in files:
        print(run(f), f)

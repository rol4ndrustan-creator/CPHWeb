# Cuts the BTR trial photos out of the Engineering Benefit Report (PDF, in the company Drive) into private/, which is not committed.
# Usage: python3 pdf/btr.py "EBR PT BTR ... result.pdf"
import sys, subprocess, tempfile, glob, os
from PIL import Image
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'private'); os.makedirs(out, exist_ok=True)
# name: (page, image number in the PDF, box to keep as left, top, right, bottom shares)
CUT = {'btr-kiln': (4, 13, (0, .04, 1, 1)), 'btr-before': (5, 17, (0, 0, 1, 1)), 'btr-grease': (8, 29, (0, 0, 1, 1)), 'btr-after': (8, 37, (0, 0, 1, .92)), 'btr-check': (8, 35, (0, .1, 1, 1))}
with tempfile.TemporaryDirectory() as t:
    subprocess.run(['pdfimages', '-png', '-p', sys.argv[1], t + '/a'], check=True)
    for n, (p, i, (l, u, r, b)) in CUT.items():
        m = Image.open(f'{t}/a-{p:03d}-{i:03d}.png').convert('RGB'); w, h = m.size
        m.crop((int(l * w), int(u * h), int(r * w), int(b * h))).save(f'{out}/{n}.jpg', quality=90)

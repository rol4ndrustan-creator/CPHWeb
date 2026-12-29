// Renders the deck's own 3D machines on white for the machine picker. Usage: node render-tiles.mjs (after a build; needs Playwright and Python with Pillow)
import { execFileSync } from 'node:child_process'; import { createRequire } from 'node:module'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire('/opt/')('playwright'), dir = path.dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto('file://' + path.join(dir, 'dist/cph-company-profile.html') + '?shot&q=2'); await p.waitForFunction(() => window.deck);
for (const id of ['dump', 'minibus']) {
  await p.evaluate((id) => { const d = window.deck, E = d.E; d.go(d.slides.findIndex((s) => s.id === 'm-' + id), 0); d.settle(8); E.scene.background?.set?.(0xffffff); E.floorC.material.color.set(0xffffff); E.floorC.material.toneMapped = false; E.look({ shift: 0, lift: 0 }, true); d.settle(1); document.querySelector('#stage').style.visibility = 'hidden'; document.querySelectorAll('#stage *').forEach((x) => (x.style.visibility = 'hidden')); document.body.style.background = '#fff'; }, id);
  await p.screenshot({ path: `/tmp/${id}.png` });
  execFileSync('python3', ['-I', '-c', `from PIL import Image,ImageChops\nim=Image.open('/tmp/${id}.png').convert('RGB');b=ImageChops.difference(im,Image.new('RGB',im.size,im.getpixel((5,5)))).convert('L').point(lambda a:255 if a>14 else 0).getbbox();print(im.getpixel((5,5)),b);k=255/im.getpixel((5,5))[0];im=im.crop(b).point(lambda v:min(255,round(v*k+1)));im.thumbnail((640,640));im.save('${dir}/assets/render/${id}.webp',quality=84)`], { stdio: 'inherit' });
}
await b.close();

// Builds the compact company profile as a PDF. Usage: npm run pdf   (needs Playwright and Python with Pillow)
import { build } from 'esbuild'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { createRequire } from 'node:module'; import { fileURLToPath, pathToFileURL } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url)), root = path.join(dir, '..'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cph-pdf-')), out = path.join(root, 'dist/CPH-Company-Profile.pdf');
const names = fs.readdirSync(path.join(root, 'assets/img')).filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5));
// the page code only needs to know which photos exist; the files themselves are added below
const stub = { name: 'photos', setup(b) { b.onLoad({ filter: /assets[\\/]img[\\/]index\.js$/ }, () => ({ contents: `export default {${names.map((n) => `'${n}':'data:,'`)}}` })); } };
await build({ entryPoints: [path.join(dir, 'pages.js')], bundle: true, platform: 'node', format: 'esm', outfile: path.join(tmp, 'pages.mjs'), plugins: [stub], logLevel: 'warning' });
const { html, jobs } = await import(pathToFileURL(path.join(tmp, 'pages.mjs')));
for (const j of Object.values(jobs)) j.src = j.key.startsWith('y-') ? path.join(root, 'private', j.key.slice(2) + '.jpg') : j.key.startsWith('x-') ? path.join(root, 'assets/pdf', j.key.slice(2) + '.jpg') : path.join(root, 'assets/img', j.key + '.webp');
const gone = Object.values(jobs).filter((j) => !fs.existsSync(j.src)); if (gone.length) throw new Error('Photos missing (for private/ see pdf/btr.py): ' + gone.map((j) => j.key));
fs.writeFileSync(path.join(tmp, 'jobs.json'), JSON.stringify(jobs)); execFileSync('python3', ['-I', path.join(dir, 'images.py'), path.join(tmp, 'jobs.json'), path.join(tmp, 'img.json')], { stdio: 'inherit' });
const img = JSON.parse(fs.readFileSync(path.join(tmp, 'img.json'), 'utf8')), font = (f) => `url(${pathToFileURL(path.join(root, '../src/assets/fonts', f))})`;
const css = fs.readFileSync(path.join(dir, 'pdf.css'), 'utf8').replace('ARCHIVO', font('archivo-latin.woff2')).replace('PLEX', font('ibm-plex-mono-500-latin.woff2')), logo = `<img src="${pathToFileURL(path.join(root, '../src/assets/img/cph-logo.png'))}" alt="CPH">`;
const doc = `<!doctype html><html lang="en"><meta charset="utf-8"><title>PT Catur Putraharmonis | Company Profile</title><style>${css}</style><body>${html.replaceAll('{{LOGO}}', logo).replace(/\{\{([^}]+)\}\}/g, (_, k) => img[k])}</body></html>`;
fs.writeFileSync(path.join(tmp, 'p.html'), doc); fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
const { chromium } = createRequire('/opt/')('playwright'), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1123, height: 794 } });
await p.goto(pathToFileURL(path.join(tmp, 'p.html')).href); await p.evaluate(() => document.fonts.ready);
// nothing may spill out of a page or a box
const bad = await p.evaluate(() => { const L = []; for (const s of document.querySelectorAll('.pg')) { const r = s.getBoundingClientRect(), f = s.querySelector(':scope > footer')?.getBoundingClientRect(); for (const e of s.querySelectorAll('main *, .ct *, .contact *')) { const q = e.getBoundingClientRect(); if (!q.width || e.closest('svg')) continue; if (q.right > r.right + 1 || q.bottom > (e.closest('main') && f ? f.top : r.bottom) + 1) { L.push(s.id + ': ' + e.tagName + ' ' + e.textContent.slice(0, 40)); break; } } for (const e of s.querySelectorAll('.card, .oil>div, .bento>div, .road>div, .sup>div')) if (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1) L.push(s.id + ' box: ' + e.textContent.slice(0, 40)); } return L; });
if (bad.length) console.log('DOES NOT FIT\n' + bad.join('\n'));
await p.pdf({ path: out, width: '297mm', height: '210mm', printBackground: true, tagged: true, outline: true }); await b.close(); fs.rmSync(tmp, { recursive: true });
console.log(path.relative(root, out), (fs.statSync(out).size / 1048576).toFixed(1) + ' MB');

// Renders the motion pieces into ../src/assets/video/. Uses the machine's Chromium if CHROME is set.
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const out = path.resolve('../src/assets/video'); fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const browserExecutable = process.env.CHROME || null;
const jobs = [['HeroFilm', 'hero'], ['HeroFilmTall', 'hero-tall']];
for (const [id, name] of jobs) {
  const composition = await selectComposition({ serveUrl, id, browserExecutable });
  for (const [codec, ext, extra] of [['vp9', 'webm', { crf: 36 }], ['h264', 'mp4', { crf: 28 }]]) {
    await renderMedia({ composition, serveUrl, codec, outputLocation: `${out}/${name}.${ext}`, browserExecutable, muted: true, ...extra, chromiumOptions: { gl: 'swangle' } });
    console.log('done', name, ext);
  }
}

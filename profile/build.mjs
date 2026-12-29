// Bundles the live company profile into one HTML file that opens without a network.
import { build } from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url)), at = (p) => path.join(dir, p);
const data = Object.fromEntries(['.glb', '.jpg', '.png', '.webp', '.woff2'].map((e) => [e, 'dataurl']));
const out = await build({ entryPoints: [at('src/deck.js')], bundle: true, minify: true, format: 'iife', target: 'es2022', write: false, outdir: at('dist'), loader: data, logLevel: 'warning' });
const get = (e) => out.outputFiles.find((f) => f.path.endsWith(e)).text;
const html = fs.readFileSync(at('src/index.html'), 'utf8').replace('/*CSS*/', () => get('.css')).replace('/*JS*/', () => get('.js').replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--'));
fs.mkdirSync(at('dist'), { recursive: true }); fs.writeFileSync(at('dist/cph-company-profile.html'), html);
console.log('dist/cph-company-profile.html', (html.length / 1048576).toFixed(1) + ' MB');

// Static build. Usage:
//   node build.js            review/mockup build (shows "To confirm" markers)
//   node build.js --prod     production build (drops pending/proposal items and markers)
//   BASE=/cph/ node build.js deploy under a sub-path
const fs = require('fs');
const path = require('path');
const ctx = require('./src/lib/ctx');

ctx.review = !process.argv.includes('--prod');
ctx.base = process.env.BASE || '/';
ctx.lang = 'en'; // 'id' and 'zh-cn' after design approval

const OUT = path.join(__dirname, 'dist');
fs.rmSync(OUT, { recursive: true, force: true });

const generators = ['home', 'products', 'industries', 'support', 'distribution', 'about', 'rfq'].map((n) => require(`./src/pages/${n}`));
const pages = generators.flatMap((g) => g());

const paths = new Set();
for (const p of pages) {
  if (paths.has(p.path)) throw new Error(`Duplicate route ${p.path}`);
  paths.add(p.path);
  const file = path.join(OUT, ctx.lang, p.path, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, p.html);
}

// Root: send visitors to the language home.
fs.writeFileSync(path.join(OUT, 'index.html'), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>PT Catur Putraharmonis</title><meta http-equiv="refresh" content="0; url=${ctx.base}${ctx.lang}/"><link rel="canonical" href="https://www.catur-putraharmonis.com/${ctx.lang}/"></head><body><a href="${ctx.base}${ctx.lang}/">PT Catur Putraharmonis</a></body></html>`);

// 404 page (GitHub Pages and most static hosts serve /404.html)
const { page } = require('./src/lib/layout');
const { h } = require('./src/lib/html');
fs.writeFileSync(path.join(OUT, '404.html'), page({
  title: 'Page not found', description: 'The page you asked for does not exist.', path: '404', section: '',
  body: h`<section class="page-head"><div class="wrap"><h1>Page not found</h1><p class="lede">The address may have changed. Use the product finder or send us your requirement directly.</p><div class="actions"><a class="btn btn-primary" href="${ctx.url('products/')}"><span>Product finder</span></a><a class="btn btn-secondary" href="${ctx.url('request-a-quote/')}"><span>Request a quote</span></a></div></div></section>`,
}));

fs.cpSync(path.join(__dirname, 'src/assets'), path.join(OUT, 'assets'), { recursive: true });

// Sitemap + robots
const urls = [...paths].map((p) => `<url><loc>https://www.catur-putraharmonis.com/${ctx.lang}/${p}</loc></url>`).join('');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), ctx.review ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\nSitemap: https://www.catur-putraharmonis.com/sitemap.xml\n');

console.log(`Built ${pages.length} pages (${ctx.review ? 'review' : 'production'}) into dist/`);

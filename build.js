// Static build for all three languages.
//   node build.js                 build into dist/ for base "/"
//   BASE=/CPHWeb/v2/ node build.js  build for a sub-path (GitHub Pages preview)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
execFileSync(process.execPath, [path.join(__dirname, 'scripts/validate.js')], { stdio: 'inherit' });

const ctx = require('./src/lib/ctx');
const titleCase = require('./src/lib/titlecase');
const usTire = require('./src/lib/ustire');
const localText = require('./src/lib/localtext');
ctx.base = process.env.BASE || '/';
const OUT = path.join(__dirname, 'dist');
fs.rmSync(OUT, { recursive: true, force: true });

// Phase 2 (equipment advisor, comparison, calculators) is kept in the repo but not
// published until its data is verified. Build it locally with PHASE2=1.
const PHASE2 = process.env.PHASE2 === '1';
const gens = ['home', 'machines', 'part', 'landing', 'products', 'brands', 'choose', 'about', 'business', 'retail', 'sections', 'resources', 'knowledge', 'news', ...(PHASE2 ? ['tools'] : [])].map((n) => require(`./src/pages/${n}`));
let total = 0; let ROUTES = []; const STUBS = new Set();
for (const lang of Object.keys(ctx.LANGS)) {
  ctx.lang = lang;
  const seen = new Set();
  for (const p of gens.flatMap((g) => g())) {
    if (seen.has(p.path)) throw new Error(`Duplicate route ${lang}/${p.path}`);
    seen.add(p.path);
    if (p.stub) STUBS.add(p.path);
    const file = path.join(OUT, ctx.LANGS[lang].path, p.path, 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, localText(usTire(titleCase(p.html, lang), lang), lang));
    total++;
  }
  ROUTES = [...seen].filter((r) => !STUBS.has(r));
}

// Root: pick the visitor's language, default Bahasa Indonesia.
fs.writeFileSync(path.join(OUT, 'index.html'), `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>PT Catur Putraharmonis</title><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${ctx.abs('', 'id')}">
<script>var l=(navigator.language||'id').toLowerCase();location.replace('${ctx.base}'+(l.indexOf('zh')===0?'zh-cn':l.indexOf('en')===0?'en':'id')+'/');</script>
<meta http-equiv="refresh" content="2; url=${ctx.base}id/"></head><body><p><a href="${ctx.base}id/">Bahasa Indonesia</a> · <a href="${ctx.base}en/">English</a> · <a href="${ctx.base}zh-cn/">简体中文</a></p></body></html>`);

// Old addresses (the /v2/ and /v3/ previews, V2 "solutions" and "tools", v1 "request-a-quote")
// are sent to their current page from 404.html. A path that maps to itself stays on the 404 page, so there is no loop.
const redirectJs = String.raw`(function(){var b=${JSON.stringify(ctx.base)},p=location.pathname;if(p.indexOf(b)!==0)return;
var r=p.slice(b.length),n=r.replace(/index\.html$/,'').replace(/^v[23]\//,'')
.replace(/^(zh|cn|zh-hans)(\/|$)/,'zh-cn$2')
.replace(/^(id|en|zh-cn)\/solutions(\/|$)/,'$1/services$2')
.replace(/^(id|en|zh-cn)\/tools(\/.*)?$/,'$1/resources/')
.replace(/^(id|en|zh-cn)\/request-a-quote\/?$/,'$1/contact/');
if(n&&!/^(id|en|zh-cn)(\/|$)/.test(n))n='id/'+n;
if(n&&!/\/$/.test(n)&&!/\.[a-z0-9]+$/i.test(n))n+='/';
if(n!==r)location.replace(b+n+location.search+location.hash)})();`;
// 404 in all three languages on one page, in the site's look.
ctx.lang = 'id';
fs.writeFileSync(path.join(OUT, '404.html'), `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 | CPH</title><meta name="robots" content="noindex"><script>${redirectJs}</script><link rel="stylesheet" href="${ctx.asset('css/site.css')}"></head>
<body><main class="ph grain" style="min-height:100vh;display:grid;align-content:center"><div class="wrap">
<a href="${ctx.base}id/"><img src="${ctx.asset('img/cph-logo.png')}" alt="PT Catur Putraharmonis" width="160" style="filter:brightness(0) invert(1);margin-bottom:48px"></a>
<p class="idx">Error 404</p><h1>Halaman tidak ditemukan.</h1><p class="lede">Page not found. 页面不存在。</p>
<div class="actions"><a class="btn btn-red" href="${ctx.base}id/"><span>Beranda</span></a><a class="btn btn-line" href="${ctx.base}en/products/"><span>Products</span></a><a class="btn btn-line" href="${ctx.base}zh-cn/"><span>首页</span></a></div>
</div></main></body></html>`);

fs.cpSync(path.join(__dirname, 'src/assets'), path.join(OUT, 'assets'), { recursive: true, filter: (s) => (!s.endsWith('.jpg') || s.endsWith('share.jpg')) && (PHASE2 || !/js[\\/](advisor|compare|calc|calc-core|contact|resources)\.js$/.test(s)) });
require('./src/lib/news').copyPhotos(OUT);
// Admin page for What's New (not linked, not indexed). It writes posts to the deploy branch through the GitHub API.
fs.cpSync(path.join(__dirname, 'src/admin'), path.join(OUT, 'admin'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'assets/data'), { recursive: true });
for (const lang of Object.keys(ctx.LANGS)) { ctx.lang = lang; fs.writeFileSync(path.join(OUT, `assets/data/search-${lang}.json`), JSON.stringify(require('./src/lib/searchindex')())); }
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
// Preview builds are not indexed. INDEX=1 publishes an open robots.txt with the sitemap.
fs.writeFileSync(path.join(OUT, 'robots.txt'), process.env.INDEX === '1' ? `User-agent: *\nAllow: /\nSitemap: ${ctx.site}${ctx.base}sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${ROUTES.map((r) => Object.keys(ctx.LANGS).map((l) => `<url><loc>${ctx.abs(r, l)}</loc>${Object.keys(ctx.LANGS).map((x) => `<xhtml:link rel="alternate" hreflang="${ctx.LANGS[x].html}" href="${ctx.abs(r, x)}"/>`).join('')}</url>`).join('')).join('')}</urlset>`);
console.log(`Built ${total} pages in ${Object.keys(ctx.LANGS).length} languages into dist/ (base ${ctx.base})`);

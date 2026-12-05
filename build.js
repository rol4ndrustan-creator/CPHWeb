// Static build for all three languages.
//   node build.js                 build into dist/ for base "/"
//   BASE=/CPHWeb/v2/ node build.js  build for a sub-path (GitHub Pages preview)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
execFileSync(process.execPath, [path.join(__dirname, 'scripts/validate.js')], { stdio: 'inherit' });

const ctx = require('./src/lib/ctx');
const { L, t, UI } = require('./src/lib/i18n');
ctx.base = process.env.BASE || '/';
const OUT = path.join(__dirname, 'dist');
fs.rmSync(OUT, { recursive: true, force: true });

const D = (f) => require(`./data/${f}`);
const products = D('products.json').filter((p) => p.publish === 'live');
const brands = D('brands.json'); const categories = D('categories.json'); const industries = D('industries.json');
const equipment = D('equipment/models.json'); const mfr = D('equipment/manufacturers.json'); const compat = D('compatibility.json');
const sources = D('sources.json'); const company = D('company.json'); const PG = D('content/pages.json');
const { EQ_CATS } = require('./src/pages/shared');

// Client data bundle: public fields only, already in the page language.
function bundle(lang) {
  const C = require('./src/lib/components');
  const spec = (s) => { const k = `v.${s.value}`; return { key: s.key, label: t(`spec.${s.key}`), value: UI[k] ? L(UI[k]) : s.value }; };
  const pub = (s) => (s && s.public ? { title: s.title, url: s.url } : null);
  return {
    lang,
    wa: company.whatsapp.wa,
    site: ctx.abs(''),
    products: products.map((p) => ({
      id: p.id, category: p.category, model: p.model, brand: C.brandName(p.brand), group: C.groupName(p),
      label: L(p.label), url: ctx.abs(`products/${p.category}/${p.slug}/`), path: ctx.url(`products/${p.category}/${p.slug}/`),
      image: p.image ? ctx.asset('img/' + p.image.src) : null, specs: p.specs.map(spec), facets: p.facets, industries: p.industries,
      applications: L(p.applications), tds: pub(sources.find((s) => s.id === p.tds)),
    })),
    categories: Object.fromEntries(categories.map((c) => [c.slug, L(c.name)])),
    industries: Object.fromEntries(industries.map((i) => [i.slug, L(i.name)])),
    eqCats: Object.fromEntries(Object.entries(EQ_CATS).map(([k, v]) => [k, L(v)])),
    manufacturers: Object.fromEntries(mfr.map((m) => [m.id, m.name])),
    equipment: equipment.map((e) => ({ id: e.id, manufacturer: e.manufacturer, model: e.model, category: e.category, generation: e.generation, engine: e.engine,
      requirements: Object.fromEntries(Object.entries(e.requirements).map(([k, r]) => [k, { value: r.size || r.spec || null, status: r.status, sources: r.sources.map((s) => pub(sources.find((x) => x.id === s))).filter(Boolean) }])) })),
    mappings: compat.mappings,
    reasons: Object.fromEntries(Object.entries(compat.reasons).map(([k, v]) => [k, L(v)])),
    calc: { tire: { costPer: L(PG.calc.tire.costPer), fleetPer: L(PG.calc.tire.fleetPer), annualCost: L(PG.calc.tire.annualCost), replacements: L(PG.calc.tire.replacements), breakeven: L(PG.calc.tire.breakeven), title: L(PG.calc.tire.title) },
      lube: Object.fromEntries(['changes', 'litres', 'oilCost', 'maintCost', 'downTotal', 'perHour', 'totalYear', 'breakeven', 'title'].map((k) => [k, L(PG.calc.lube[k])])),
      battery: Object.fromEntries(['annual', 'perMonth', 'title'].map((k) => [k, L(PG.calc.battery[k])])) },
    t: Object.fromEntries(Object.keys(UI).map((k) => [k, L(UI[k])])),
  };
}

const gens = ['home', 'products', 'tools', 'sections'].map((n) => require(`./src/pages/${n}`));
let total = 0; let ROUTES = [];
for (const lang of Object.keys(ctx.LANGS)) {
  ctx.lang = lang;
  const seen = new Set();
  for (const p of gens.flatMap((g) => g())) {
    if (seen.has(p.path)) throw new Error(`Duplicate route ${lang}/${p.path}`);
    seen.add(p.path);
    const file = path.join(OUT, ctx.LANGS[lang].path, p.path, 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, p.html);
    total++;
  }
  ROUTES = [...seen];
  fs.mkdirSync(path.join(OUT, 'assets/data'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'assets/data', `${lang}.json`), JSON.stringify(bundle(lang)));
}

// Root: pick the visitor's language, default Bahasa Indonesia.
fs.writeFileSync(path.join(OUT, 'index.html'), `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>PT Catur Putraharmonis</title><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${ctx.abs('', 'id')}">
<script>var l=(navigator.language||'id').toLowerCase();location.replace('${ctx.base}'+(l.indexOf('zh')===0?'zh-cn':l.indexOf('en')===0?'en':'id')+'/');</script>
<meta http-equiv="refresh" content="2; url=${ctx.base}id/"></head><body><p><a href="${ctx.base}id/">Bahasa Indonesia</a> · <a href="${ctx.base}en/">English</a> · <a href="${ctx.base}zh-cn/">简体中文</a></p></body></html>`);

// 404 in all three languages on one page.
ctx.lang = 'en';
fs.writeFileSync(path.join(OUT, '404.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | CPH</title><link rel="stylesheet" href="${ctx.asset('css/site.css')}"></head><body><main class="sec"><div class="wrap prose-w"><h1>Page not found</h1><p>Halaman tidak ditemukan. 页面不存在。</p><p><a class="btn btn-primary" href="${ctx.base}id/">Beranda</a> <a class="btn btn-ghost" href="${ctx.base}en/products/">Products</a> <a class="btn btn-ghost" href="${ctx.base}zh-cn/">首页</a></p></div></main></body></html>`);

fs.cpSync(path.join(__dirname, 'src/assets'), path.join(OUT, 'assets'), { recursive: true, filter: (s) => !s.endsWith('.jpg') || s.includes('makassar-drum-aisle') });
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(path.join(OUT, 'robots.txt'), 'User-agent: *\nDisallow: /\n'); // preview: not indexed until approved
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${ROUTES.map((r) => Object.keys(ctx.LANGS).map((l) => `<url><loc>${ctx.abs(r, l)}</loc>${Object.keys(ctx.LANGS).map((x) => `<xhtml:link rel="alternate" hreflang="${ctx.LANGS[x].html}" href="${ctx.abs(r, x)}"/>`).join('')}</url>`).join('')).join('')}</urlset>`);
console.log(`Built ${total} pages in ${Object.keys(ctx.LANGS).length} languages into dist/ (base ${ctx.base})`);

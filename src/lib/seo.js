// Search title and description of a page (data/seo.json). The visible page text is not changed here.
const { L } = require('./i18n');
const ctx = require('./ctx');
const D = require('../../data/seo.json');

const LINE = { 'dunlop-falken': 'tires', 'hankook-laufenn': 'tires', michelin: 'tires', 'mobil-1': 'lubricants', 'gs-astra': 'batteries', incoe: 'batteries' };
// "Ban Westlake AS868", "Westlake AS868 Tire": the product word people search with, unless the name has it already.
function withWord(cat, name) {
  const w = D.word[cat]; if (!w || /coolant|oil\b|\b(ban|oli|aki|gemuk|tires?|batter)/i.test(name)) return name;
  return L(w).replace('{n}', name.replace(/ Series$/, ''));
}
function productTitle(cat, name, label) {
  const base = withWord(cat, name); const full = label ? `${base}: ${label}` : base;
  return full.length <= (ctx.lang === 'zh' ? 40 : 60) ? full : base;
}
const width = (x) => (ctx.lang === 'zh' ? [30, 90] : [75, 160]);
function meta(path, title, description) {
  let t = D.titles[path] ? L(D.titles[path]) : title;
  const m = path.match(/^about\/retail\/([^/]+)\/[^/]+\/$/);
  if (m && LINE[m[1]] && /^(Dunlop|Falken|Hankook|Laufenn|Michelin|Mobil|GS Astra|Incoe)/i.test(t)) t = withWord(LINE[m[1]], t);
  let d = D.descriptions[path] ? L(D.descriptions[path]) : String(description).trim();
  const [min, max] = width();
  if (d.length < min) d = `${/[.!?。！？]$/.test(d) ? d : d + (ctx.lang === 'zh' ? '。' : '.')}${ctx.lang === 'zh' ? '' : ' '}${L(D.tail)}`;
  // Too long for a result line: keep whole sentences.
  if (d.length > max) { let out = ''; for (const x of d.match(/[^.!?。！？]+(?:[.!?。！？]+(?=\s|$|[\u4e00-\u9fff])|$|[.!?])/g) || []) { if ((out + x).length > max) break; out += x; } if (out.trim().length >= min) d = out.trim(); }
  return { full: path === '' || /Catur Putraharmonis/.test(t) ? t : `${t} | CPH`, description: d };
}
module.exports = { meta, productTitle };

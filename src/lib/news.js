// What's New posts. Each post is a folder written by the admin page (src/admin/): <slug>/post.json plus its photos.
// The live posts are kept on the deploy branch in news/, so publishing a post never touches the site's code.
// A post with a mistake is left out with a warning; it never stops the build.
const fs = require('fs');
const path = require('path');
const ctx = require('./ctx');
const DIR = process.env.NEWS_DIR || path.join(__dirname, '../../news');
const T = (en, id, zh) => ({ en, id, zh });
const CATS = {
  event: T('Events', 'Kegiatan', '活动'), field: T('Field work', 'Kerja lapangan', '现场工作'), award: T('Awards', 'Penghargaan', '荣誉'),
  product: T('Products', 'Produk', '产品'), notice: T('Announcements', 'Pengumuman', '公告'),
  guide: T('Guides', 'Panduan', '指南'), industry: T('Industry news', 'Info industri', '行业资讯'),
};
const str = (x) => typeof x === 'string' && x.trim().length > 0;
const PHOTO = /^[a-z0-9-]+\.jpg$/;
function check(slug, x) {
  if (!/^[a-z0-9][a-z0-9-]{2,90}$/.test(slug)) return 'folder name';
  if (!x || typeof x !== 'object') return 'post.json';
  if (!['published', 'draft'].includes(x.status)) return 'status';
  if (!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(x.date)) return 'date';
  if (!Object.hasOwn(CATS, x.category)) return 'category';
  for (const k of ['title', 'summary', 'body']) if (!x[k] || !str(x[k].id)) return `${k}.id`;
  if (!Array.isArray(x.photos) || !x.photos.every((p) => p && PHOTO.test(p.f) && PHOTO.test(p.s) && p.w > 0 && p.h > 0 && [p.f, p.s].every((f) => { try { return fs.lstatSync(path.join(DIR, slug, f)).isFile(); } catch { return false; } }))) return 'photos';
  if (!x.photos.every((p) => p.credit === undefined || (p.credit && str(p.credit.by) && str(p.credit.l) && [p.credit.u, p.credit.lu || 'https://x'].every((u) => /^https:\/\/[^\s"<>]+$/.test(u))))) return 'photo credit';
  // Optional, written by hand for articles: links to our own pages, named sources and the WhatsApp question.
  if (x.links && !(Array.isArray(x.links) && x.links.every((l) => l && /^[a-z0-9][a-z0-9/-]*\/(#[a-z0-9-]+)?$/.test(l.p) && l.t && str(l.t.id)))) return 'links';
  if (x.sources && !(Array.isArray(x.sources) && x.sources.every((l) => l && (str(l.t) || (l.t && str(l.t.id))) && (l.u === undefined || /^https:\/\/[^\s"<>]+$/.test(l.u))))) return 'sources';
  if (x.ask && !str(x.ask.id)) return 'ask';
  return null;
}
let cache;
function posts() {
  if (cache) return cache;
  cache = [];
  if (!fs.existsSync(DIR)) return cache;
  for (const e of fs.readdirSync(DIR, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    let x = null; try { x = JSON.parse(fs.readFileSync(path.join(DIR, e.name, 'post.json'), 'utf8')); } catch { /* reported below */ }
    const bad = check(e.name, x);
    if (bad) { console.warn(`What's New: "${e.name}" left out (check: ${bad})`); continue; }
    if (x.status === 'published') cache.push({ ...x, slug: e.name });
  }
  cache.sort((a, b) => b.date.localeCompare(a.date) || String(b.created || '').localeCompare(String(a.created || '')));
  return cache;
}
const MONTHS = { en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'] };
const date = (d) => { const [y, m, n] = d.split('-').map(Number); return ctx.lang === 'zh' ? `${y}年${m}月${n ? `${n}日` : ''}` : `${n ? `${n} ` : ''}${MONTHS[ctx.lang][m - 1]} ${y}`; };
// A language the admin left empty shows the Indonesian text.
const pick = (o) => (o && str(o[ctx.lang]) ? o[ctx.lang] : o.id);
const has = (x) => ['title', 'summary', 'body'].every((k) => str(x[k][ctx.lang]));
const src = (x, f) => ctx.asset(`news/${x.slug}/${f}`);
function copyPhotos(out) {
  for (const x of posts()) for (const p of x.photos) for (const f of [p.f, p.s]) { fs.mkdirSync(path.join(out, 'assets/news', x.slug), { recursive: true }); fs.copyFileSync(path.join(DIR, x.slug, f), path.join(out, 'assets/news', x.slug, f)); }
}
module.exports = { posts, CATS, date, pick, has, src, copyPhotos };

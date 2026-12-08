// Language helpers. Content objects are {en, id, zh}; UI strings live in data/i18n/ui.json.
const ctx = require('./ctx');
const UI = require('../../data/i18n/ui.json');
// L(obj): pick the current language from an {en,id,zh} object (or return a plain value).
const L = (o, lang = ctx.lang) => {
  if (o === null || o === undefined) return '';
  if (typeof o !== 'object' || Array.isArray(o)) return o;
  if (process.env.I18N_AUDIT && lang !== 'en' && (o[lang] === undefined || o[lang] === '') && o.en) require('fs').appendFileSync(process.env.I18N_AUDIT, `L\t${lang}\t${String(o.en).slice(0, 140).replace(/\s+/g, ' ')}\n`);
  return o[lang] !== undefined && o[lang] !== '' ? o[lang] : o.en;
};
// t(key, vars): UI string with {placeholders}.
const t = (key, vars = {}, lang = ctx.lang) => {
  const e = UI[key];
  if (!e) throw new Error(`Missing UI string ${key}`);
  if (process.env.I18N_AUDIT && lang !== 'en' && !e[lang]) require('fs').appendFileSync(process.env.I18N_AUDIT, `t\t${lang}\t${key}\n`);
  return String(e[lang] || e.en).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
};
const has = (key) => !!UI[key];
module.exports = { L, t, has, UI };
// s('home.h1a', vars): V3 site copy from data/i18n/site.json.
const SITE = require('../../data/i18n/site.json');
const s = (path, vars = {}, lang = ctx.lang) => {
  const o = path.split('.').reduce((a, k) => (a ? a[k] : undefined), SITE);
  if (o === undefined) throw new Error(`Missing site string ${path}`);
  if (Array.isArray(o)) return o.map((x) => L(x, lang));
  return String(L(o, lang)).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
};
module.exports.s = s;
module.exports.SITE = SITE;

// Language helpers. Content objects are {en, id, zh}; UI strings live in data/i18n/ui.json.
const ctx = require('./ctx');
const UI = require('../../data/i18n/ui.json');
// L(obj): pick the current language from an {en,id,zh} object (or return a plain value).
const L = (o, lang = ctx.lang) => {
  if (o === null || o === undefined) return '';
  if (typeof o !== 'object' || Array.isArray(o)) return o;
  return o[lang] !== undefined && o[lang] !== '' ? o[lang] : o.en;
};
// t(key, vars): UI string with {placeholders}.
const t = (key, vars = {}, lang = ctx.lang) => {
  const e = UI[key];
  if (!e) throw new Error(`Missing UI string ${key}`);
  return String(e[lang] || e.en).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
};
const has = (key) => !!UI[key];
module.exports = { L, t, has, UI };

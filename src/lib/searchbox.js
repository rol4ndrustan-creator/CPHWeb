// Search field, used in the homepage hero, the machines page and the header panel. Results come from data/search-<lang>.json.
const { h } = require('./html');
const ctx = require('./ctx');
const { t, s } = require('./i18n');
const C = require('./components');
const wa = require('./wa');
let n = 0;
const box = () => { const id = `sb${++n}`; return h`<form class="sb" role="search" data-search action="${ctx.url('machines/')}">
  <label class="sr-only" for="${id}">${s('find.label')}</label>
  <div class="sb-in">${C.icon('search')}<input id="${id}" name="q" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="${s('find.ph')}"><button class="btn btn-red btn-sm" type="submit"><span>${s('find.btn')}</span></button></div>
  <div class="sb-out" data-search-out hidden></div><p class="sr-only" role="status" data-search-n></p>
</form>`; };
// Texts the browser code needs, once per page.
const cfg = () => ({ src: ctx.asset(`data/search-${ctx.lang}.json`), root: ctx.url(''), wa: `https://wa.me/${wa.NUMBER}?text=`, hello: t('msg.hello'), msg: s('find.msg'), site: t('msg.site'), company: t('msg.company'), lang: ctx.lang.toUpperCase(), g: { m: s('find.m'), s: s('find.s'), p: s('find.p'), v: s('find.v'), n: s('nav.news'), c: s('find.c') }, also: s('find.also'), none: s('find.none'), ask: s('find.ask'), err: s('find.err'), found: s('find.found') });
module.exports = { box, cfg };

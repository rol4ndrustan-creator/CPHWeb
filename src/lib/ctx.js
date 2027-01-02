// Build context shared by templates. build.js sets lang and base for each pass.
const LANGS = { id: { path: 'id', html: 'id', og: 'id_ID' }, en: { path: 'en', html: 'en', og: 'en_US' }, zh: { path: 'zh-cn', html: 'zh-Hans', og: 'zh_CN' } };
const ctx = {
  LANGS,
  lang: 'id',
  base: '/',
  // SITE=https://www.example.com builds for another domain (see tools/deploy/package.sh).
  site: process.env.SITE || 'https://rol4ndrustan-creator.github.io',
  url(path = '', lang = this.lang) { return `${this.base}${LANGS[lang].path}/${path}`; },
  asset(path) { return `${this.base}assets/${path}`; },
  // Address used in WhatsApp messages. It must be a page that opens: set PUB=https://www.example.com/ in the
  // build once the company domain serves this site. Until then links point at the published address.
  pubBase() { return process.env.PUB || (process.env.SITE ? `${this.site}${this.base}` : `${this.site}/CPHWeb/`); },
  pub(path = '', lang = this.lang) { return `${this.pubBase()}${LANGS[lang].path}/${path}`; },
  abs(path = '', lang = this.lang) { return `${this.site}${this.url(path, lang)}`; },
};
module.exports = ctx;

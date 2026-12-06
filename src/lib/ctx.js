// Build context shared by templates. build.js sets lang and base for each pass.
const LANGS = { id: { path: 'id', html: 'id', og: 'id_ID' }, en: { path: 'en', html: 'en', og: 'en_US' }, zh: { path: 'zh-cn', html: 'zh-Hans', og: 'zh_CN' } };
const ctx = {
  LANGS,
  lang: 'id',
  base: '/',
  site: 'https://rol4ndrustan-creator.github.io',
  url(path = '', lang = this.lang) { return `${this.base}${LANGS[lang].path}/${path}`; },
  asset(path) { return `${this.base}assets/${path}`; },
  // Public domain used in WhatsApp messages, so links customers forward point at the company site.
  pub(path = '', lang = this.lang) { return `https://www.catur-putraharmonis.com/${LANGS[lang].path}/${path}`; },
  abs(path = '', lang = this.lang) { return `${this.site}${this.url(path, lang)}`; },
};
module.exports = ctx;

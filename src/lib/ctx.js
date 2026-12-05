// Build context shared by templates. Set once by build.js.
// lang: route prefix ('en' now; 'id' and 'zh-cn' later)
// base: deployment base path, e.g. '/' or '/cph/'
// review: true for the mockup/review build (shows "To confirm" markers and pending items)

const ctx = {
  lang: 'en',
  base: '/',
  review: true,
  url(path = '') { return `${this.base}${this.lang}/${path}`; },
  asset(path) { return `${this.base}assets/${path}`; },
  abs(path = '') { return `https://www.catur-putraharmonis.com${this.url(path)}`; },
};

module.exports = ctx;

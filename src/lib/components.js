// Small shared pieces. Review tags exist only in the review build.
const { h } = require('./html');
const ctx = require('./ctx');
const brands = require('../data/brands');

const brandName = (slug) => (brands.find((b) => b.slug === slug) || { name: slug }).name;

const visible = (item) => {
  if (!item || typeof item !== 'object') return true;
  if (item.publish === 'hold') return false;
  if (!item.status || item.status === 'confirmed') return true;
  return ctx.review;
};

const review = (note, label = 'To confirm') => (ctx.review && note
  ? h`<span class="review" tabindex="0"><span class="review-tag">${label}</span><span class="review-note" role="tooltip">${note}</span></span>`
  : '');

const img = (src, alt, opts = {}) => h`<img${opts.cls ? h` class="${opts.cls}"` : ''} src="${ctx.asset('img/' + src)}" alt="${alt}"${opts.eager ? h` fetchpriority="high"` : h` loading="lazy"`} decoding="async" data-source="client" data-subject="${opts.subject || 'CPH warehouse'}"${opts.style ? h` style="${opts.style}"` : ''}>`;

module.exports = { brandName, visible, review, img };

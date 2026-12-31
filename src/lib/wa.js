// WhatsApp links. The number is the owner's confirmed sales line.
// Messages are built in the page language and never sent automatically: wa.me opens the chat for review.
const ctx = require('./ctx');
const { t, L } = require('./i18n');
const company = require('../../data/company.json');
const NUMBER = company.whatsapp.wa;
const to = (num, lines) => `https://wa.me/${num}?text=${encodeURIComponent(lines.filter((x) => x !== null && x !== undefined).join('\n'))}`;
const link = (lines) => `https://wa.me/${NUMBER}?text=${encodeURIComponent(lines.filter((x) => x !== null && x !== undefined).join('\n'))}`;
const pageLine = (path) => `${t('msg.page')}: ${ctx.pub(path)}`;
const msg = {
  general: (path) => link([t('msg.hello'), t('msg.general'), '', pageLine(path)]),
  ask: (text, path) => link([t('msg.hello'), text, '', pageLine(path)]),
  product: (p, brandName, path, kind = 'quote') => link([
    t('msg.hello'), kind === 'availability' ? t('msg.availability') : t('msg.product'),
    `- ${p.model.startsWith(brandName) ? p.model : `${brandName} ${p.model}`}`, `- ${L(p.label)}`, `- ${ctx.pub(path)}`, '', t('msg.qty'), t('msg.site'), t('msg.company'),
  ]),
  service: (name, path) => link([t('msg.hello'), t('msg.service'), `- ${name}`, '', pageLine(path), '', t('msg.company'), t('msg.site')]),
  industry: (name, path) => link([t('msg.hello'), t('msg.general'), `${t('msg.industry')}: ${name}`, '', pageLine(path), '', t('msg.company'), t('msg.site')]),
};
module.exports = { NUMBER, link, to, msg, display: company.whatsapp.number };

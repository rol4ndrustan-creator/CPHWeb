// Technical services are published in three groups; each service is a tab on its group's page.
const ctx = require('./ctx');
const GROUPS = require('../../data/service-groups.json');
const groupOf = (slug) => GROUPS.find((g) => g.services.includes(slug));
const href = (slug) => { const g = groupOf(slug); return g ? `${ctx.url(`services/${g.slug}/`)}#${slug}` : ctx.url('services/'); };
module.exports = { GROUPS, groupOf, href };

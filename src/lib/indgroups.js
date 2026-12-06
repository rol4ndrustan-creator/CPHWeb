// Industries are published in three groups; each industry is a tab on its group's page.
const ctx = require('./ctx');
const GROUPS = require('../../data/industry-groups.json');
const groupOf = (slug) => GROUPS.find((g) => g.industries.includes(slug));
const href = (slug) => { const g = groupOf(slug); return g ? `${ctx.url(`industries/${g.slug}/`)}#${slug}` : ctx.url('industries/'); };
module.exports = { GROUPS, groupOf, href };

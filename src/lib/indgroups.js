// Industries are published in three groups; each industry is a tab on its group's page.
const ctx = require('./ctx');
const GROUPS = require('../../data/industry-groups.json');
const groupOf = (slug) => GROUPS.find((g) => g.industries.includes(slug));
const href = (slug) => { const g = groupOf(slug); return g ? `${ctx.url(`industries/${g.slug}/`)}#${slug}` : ctx.url('industries/'); };
// Icon per industry, shared by the menu and the industry pages.
const ICON = { mining: 'mountain', smelters: 'flame', logistics: 'truck', construction: 'cog', manufacturing: 'factory', power: 'bolt', plantation: 'leaf', ports: 'anchor', rental: 'key' };
module.exports = { GROUPS, groupOf, href, ICON };

// The 3D tire page was dropped (owner, 2026-12-31); its old address forwards to the tire guide.
const ctx = require('../lib/ctx');
const { s } = require('../lib/i18n');
const { stub } = require('./shared');
module.exports = () => [stub('resources/inside-the-tire/', ctx.url('resources/tyres/'), s('nav.productGuides'))];

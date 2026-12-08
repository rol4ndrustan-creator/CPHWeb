// Toko (retail) brand guides: one set of pages per live line in data/retail/lines.json,
// built by the generator for its kind (src/pages/retail/<kind>.js), plus the cross-brand
// "find by car" page (finder.js) once both the Mobil and the Dunlop & Falken lines are live.
const lines = require('../../../data/retail/lines.json');

const live = () => lines.filter((l) => l.publish === 'live');
const hasFinder = () => ['mobil-1', 'dunlop-falken'].every((s) => live().some((l) => l.slug === s));
module.exports = () => [
  ...live().flatMap((line) => require(`./${line.kind}`)(line, require(`../../../data/retail/${line.slug}`))),
  ...(hasFinder() ? [require('./finder').findPage()] : []),
];
module.exports.live = live;
module.exports.hasFinder = hasFinder;

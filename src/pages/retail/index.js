// Toko (retail) brand guides: one set of pages per live line in data/retail/lines.json,
// built by the generator for its kind (src/pages/retail/<kind>.js), plus the cross-brand
// "know your battery" guide when a battery line is live, and the
// "find by car" page (finder.js) once both the Mobil and the Dunlop & Falken lines are live.
const lines = require('../../../data/retail/lines.json');

const live = () => lines.filter((l) => l.publish === 'live');
const hasFinder = () => ['mobil-1', 'dunlop-falken'].every((s) => live().some((l) => l.slug === s));
const batteryLines = () => live().filter((l) => l.kind === 'batteries');
module.exports = () => [
  ...live().flatMap((line) => require(`./${line.kind}`)(line, require(`../../../data/retail/${line.slug}`))),
  // One "know your battery" guide for every battery line.
  ...(batteryLines().length ? [require('./battery-guide').buildPage(batteryLines())] : []),
  ...(hasFinder() ? [require('./finder').findPage()] : []),
];
module.exports.live = live;
module.exports.hasFinder = hasFinder;
module.exports.batteryLines = batteryLines;

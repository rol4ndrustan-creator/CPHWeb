// Toko (retail) brand guides: one set of pages per live line in data/retail/lines.json,
// built by the generator for its kind (src/pages/retail/<kind>.js).
const lines = require('../../../data/retail/lines.json');

const live = () => lines.filter((l) => l.publish === 'live');
module.exports = () => live().flatMap((line) => require(`./${line.kind}`)(line, require(`../../../data/retail/${line.slug}`)));
module.exports.live = live;

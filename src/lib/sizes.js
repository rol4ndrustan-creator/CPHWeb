// Tire sizes that have a page of their own: products/tires/size/<slug>/. Each needs at least one live product (checked by scripts/validate.js).
const ctx = require('./ctx');
const LIST = ['7.50R16', '7.50-16', '10.00R20', '10.00-20', '11.00R20', '12.00R20', '12.00R24', '11R22.5', '14.00R25', '17.5R25', '23.5R25', '29.5R25'];
const slug = (size) => size.toLowerCase().replace(/\./g, '-');
const path = (size) => (LIST.includes(size) ? `products/tires/size/${slug(size)}/` : null);
const href = (size) => { const p = path(size); return p && ctx.url(p); };
module.exports = { LIST, slug, path, href };

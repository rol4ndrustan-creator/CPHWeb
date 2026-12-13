// Brand display order per category (owner preference, 2026-12-13): fleet tires lead with
// Westlake and MAXAM, then Hankook; Champoil always comes after Mobil.
const BRAND_ORDER = {
  tires: ['westlake', 'maxam', 'hankook', 'dunlop', 'michelin', 'mrf', 'apollo', 'aeolus'],
  lubricants: ['mobil'],
  grease: ['mobil', 'champoil'],
  batteries: ['gs-astra', 'incoe'],
};
const CAT_ORDER = ['tires', 'lubricants', 'grease', 'batteries'];
const rank = (p) => {
  const list = BRAND_ORDER[p.category] || [];
  const i = list.indexOf(p.brand);
  return i === -1 ? list.length : i;
};
// Stable sort: category, then brand priority, then original order.
const sortProducts = (arr) => arr.map((p, i) => [p, i]).sort((a, b) => (CAT_ORDER.indexOf(a[0].category) - CAT_ORDER.indexOf(b[0].category)) || (rank(a[0]) - rank(b[0])) || (a[1] - b[1])).map((x) => x[0]);
module.exports = { BRAND_ORDER, sortProducts, rank };

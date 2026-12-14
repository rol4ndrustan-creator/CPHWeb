// Brand display order per category (owner preference, 2026-12-13): fleet tires lead with
// Westlake and MAXAM, then Hankook; Champoil always comes after Mobil.
const BRAND_ORDER = {
  tires: ['westlake', 'maxam', 'hankook', 'dunlop', 'michelin', 'mrf', 'apollo', 'aeolus'],
  lubricants: ['mobil'],
  grease: ['mobil', 'champoil'],
  batteries: ['gs-astra', 'incoe'],
};
const CAT_ORDER = ['tires', 'lubricants', 'grease', 'batteries'];
// Best sellers first (CPH sales ranking, December 2026; order only, quantities not published).
// Products not in the ranking follow in their existing order.
const SALES = {
  lubricants: ['mobil-nuto-h', 'mobil-delvac-modern-15w-40-super-fleet', 'mobilube-hd-80w-90', 'mobil-dte-20-ultra', 'mobilgear-600-xp', 'mobilgear-ep', 'mobil-delvac-legend-15w-40', 'mobil-dte-named', 'mobil-vacuoline-500'],
  grease: ['mobilgrease-xhp', 'mobilux-ep'],
};
const sales = (p) => { const l = SALES[p.category] || []; const i = l.indexOf(p.slug); return i === -1 ? l.length : i; };
const rank = (p) => {
  const list = BRAND_ORDER[p.category] || [];
  const i = list.indexOf(p.brand);
  return i === -1 ? list.length : i;
};
// Stable sort: category, then brand priority, then original order.
const sortProducts = (arr) => arr.map((p, i) => [p, i]).sort((a, b) => (CAT_ORDER.indexOf(a[0].category) - CAT_ORDER.indexOf(b[0].category)) || (rank(a[0]) - rank(b[0])) || (sales(a[0]) - sales(b[0])) || (a[1] - b[1])).map((x) => x[0]);
module.exports = { BRAND_ORDER, SALES, sortProducts, rank, sales };

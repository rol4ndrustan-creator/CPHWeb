const WA = '6281141503957';
const LANGS = ['id', 'en', 'zh-cn'];
const TEMPLATES = ['', 'products/', 'products/tires/ms401/', 'products/lubricants/mobil-delvac-modern-15w-40-super-defense/', 'tools/compare/', 'tools/advisor/', 'tools/tire-cost/', 'tools/lubricant-cost/', 'tools/battery-cost/', 'industries/', 'industries/mining/', 'solutions/', 'solutions/tire-management/', 'resources/', 'resources/reading-tire-sizes/', 'about/', 'contact/'];
function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  return errors;
}
module.exports = { WA, LANGS, TEMPLATES, watchErrors };

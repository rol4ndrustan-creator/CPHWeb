const WA = '6281141503957';
const LANGS = ['id', 'en', 'zh-cn'];
// One page of every template.
const TEMPLATES = ['', 'machines/', 'machines/wheel-loader/', 'machines/mining-dump-truck/', 'products/tires/size/29-5r25/', 'products/tires/size/7-50r16/', 'areas/morowali/', 'products/', 'products/brand/maxam/', 'products/choose/', 'products/choose/truck-bus-tires/', 'products/choose/4x4-pickup-tires/', 'products/choose/gear-oil/', 'products/brand/mobil/', 'products/brand/gs-astra/', 'products/tires/', 'products/lubricants/', 'products/tires/ms405/', 'products/lubricants/mobil-delvac-modern-15w-40-super-defense/', 'industries/', 'services/', 'services/tires/', 'services/lubrication/', 'services/site-support/', 'industries/mining-construction/', 'industries/plants-power/', 'industries/transport-plantation/', 'resources/', 'resources/reading-tire-sizes/', 'about/', 'about/awards/', 'about/network/', 'about/customers/', 'contact/', 'about/workshop/locations/', 'about/workshop/booking/', 'about/retail/', 'about/retail/dunlop-falken/', 'about/retail/dunlop-falken/sp-sport-lm705/', 'about/retail/dunlop-falken/d102/', 'about/retail/dunlop-falken/reading-a-tyre/', 'about/retail/dunlop-falken/technology/', 'about/retail/mobil-1/', 'about/retail/mobil-1/m1-0w20/', 'about/retail/mobil-1/know-your-oil/', 'about/retail/find-by-car/', 'about/retail/gs-astra/', 'about/retail/gs-astra/premium/', 'about/retail/gs-astra/by-vehicle/', 'about/retail/incoe/', 'about/retail/incoe/industrial/', 'about/retail/battery-guide/', 'about/retail/aspira/', 'about/retail/aspira/filters/', 'about/retail/aspira/battery/', 'about/retail/hankook-laufenn/', 'about/retail/hankook-laufenn/laufenn-g-fit-as/', 'about/retail/hankook-laufenn/hankook-dynapro-mt2/', 'resources/tyres/', 'resources/oil/', 'resources/battery/', 'resources/parts/', 'about/workshop/'];
function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  return errors;
}
module.exports = { WA, LANGS, TEMPLATES, watchErrors };

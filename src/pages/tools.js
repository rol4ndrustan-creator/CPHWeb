// Tools & Resources: hub, product advisor, comparison, cost calculators, knowledge center and guides.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const { EQ_CATS } = require('./shared');
const PG = require('../../data/content/pages.json');
const articles = require('../../data/content/articles.json');
const sources = require('../../data/sources.json');
const industries = require('../../data/industries.json');
const categories = require('../../data/categories.json');
const u = (p) => ctx.url(p);
const T = PG.tools;

const crumb = (label, href) => [{ label: t('nav.tools'), href: 'tools/' }, { label, href }];

function hub() {
  const calcs = [['tire-cost', PG.calc.tire], ['lubricant-cost', PG.calc.lube], ['battery-cost', PG.calc.battery]];
  const body = h`
${C.pageHead({ crumbs: [{ label: t('nav.tools'), href: 'tools/' }], h1: L(T.h1), lead: L(T.lead) })}
<section class="sec"><div class="wrap">
  <div class="tool-hero">
    <a class="th-main" href="${u('tools/advisor/')}"><h2>${t('adv.title')}</h2><p>${L(T.advisorBlurb)}</p><span class="link">${t('btn.advisor')}${C.icon('arrow')}</span></a>
    <a class="th-side" href="${u('tools/compare/')}"><h2>${t('cmp.title')}</h2><p>${L(T.compareBlurb)}</p><span class="link">${t('btn.open')}${C.icon('arrow')}</span></a>
  </div>
  ${C.sectionHead(t('mega.calculators'))}
  <ul class="calc-links">${calcs.map(([s, c]) => h`<li><a href="${u(`tools/${s}/`)}"><strong>${L(c.title)}</strong><span>${L(c.lead)}</span>${C.icon('arrow')}</a></li>`)}</ul>
  ${C.sectionHead(L(T.knowledgeH), L(T.knowledgeLead), { href: u('resources/'), label: t('mega.knowledge') })}
</div></section>`;
  return { path: 'tools/', html: page({ title: t('tools.title'), description: L(T.lead), path: 'tools/', section: 'tools', body }) };
}

function advisor() {
  const body = h`
${C.pageHead({ crumbs: crumb(t('adv.title'), 'tools/advisor/'), h1: t('adv.title'), lead: t('adv.intro'), cls: 'ph-compact' })}
<section class="sec advisor" data-advisor><div class="wrap">
  <div class="tabs" role="tablist">
    <button role="tab" id="tab-industry" aria-controls="pane-industry" aria-selected="true" data-tab="industry">${t('adv.byIndustry')}</button>
    <button role="tab" id="tab-equipment" aria-controls="pane-equipment" aria-selected="false" data-tab="equipment">${t('adv.byEquipment')}</button>
    <button role="tab" id="tab-spec" aria-controls="pane-spec" aria-selected="false" data-tab="spec">${t('adv.bySpec')}</button>
  </div>
  <div class="adv-layout">
    <form class="adv-form" data-adv-form novalidate>
      <div role="tabpanel" id="pane-industry" aria-labelledby="tab-industry" data-pane="industry">
        <div class="f"><label for="a-ind">${t('f.industry')}</label><select id="a-ind" name="industry"><option value="">${t('adv.select')}</option>${industries.map((i) => h`<option value="${i.slug}">${L(i.name)}</option>`)}</select></div>
        <div class="f"><label for="a-ind-need">${t('adv.need')}</label><select id="a-ind-need" name="need1"><option value="">${t('common.all')}</option>${categories.map((c) => h`<option value="${c.slug}">${L(c.name)}</option>`)}</select></div>
      </div>
      <div role="tabpanel" id="pane-equipment" aria-labelledby="tab-equipment" data-pane="equipment" hidden>
        <div class="f"><label for="a-cat">${t('adv.category')}</label><select id="a-cat" name="cat"><option value="">${t('adv.select')}</option>${Object.keys(EQ_CATS).map((k) => h`<option value="${k}">${L(EQ_CATS[k])}</option>`)}</select></div>
        <div class="f"><label for="a-mfr">${t('adv.manufacturer')}</label><select id="a-mfr" name="mfr" disabled><option value="">${t('adv.select')}</option></select></div>
        <div class="f"><label for="a-model">${t('adv.model')}</label><select id="a-model" name="model" disabled><option value="">${t('adv.select')}</option></select></div>
        <div class="f" data-free hidden><label for="a-free">${t('adv.typeModel')}</label><input id="a-free" name="free" autocomplete="off"></div>
        <div class="f"><label for="a-year">${t('adv.year')} <small>${t('common.optional')}</small></label><input id="a-year" name="year" autocomplete="off"></div>
        <div class="f"><label for="a-config">${t('adv.config')} <small>${t('common.optional')}</small></label><input id="a-config" name="config" autocomplete="off"></div>
        <div class="f"><label for="a-cond">${t('adv.conditions')}</label><select id="a-cond" name="cond"><option value="">${t('adv.select')}</option><option value="highway">${t('v.highway')}</option><option value="mixed">${t('v.mixed')}</option><option value="offroad">${t('v.offroad')}</option></select></div>
        <div class="f"><label for="a-need">${t('adv.need')}</label><select id="a-need" name="need"><option value="">${t('common.all')}</option><option value="tire">${t('adv.req.tire')}</option><option value="engineOil">${t('adv.req.engineOil')}</option><option value="hydraulicOil">${t('adv.req.hydraulicOil')}</option></select></div>
      </div>
      <div role="tabpanel" id="pane-spec" aria-labelledby="tab-spec" data-pane="spec" hidden>
        <div class="f"><label for="a-scat">${t('f.category')}</label><select id="a-scat" name="scat">${categories.map((c) => h`<option value="${c.slug}">${L(c.name)}</option>`)}</select></div>
        <div class="f" data-sf="tires"><label for="a-size">${t('adv.tireSize')}</label><input id="a-size" name="size" placeholder="11.00-20" autocomplete="off"><small>${t('adv.tireSizeHelp')}</small></div>
        <div class="f" data-sf="tires"><label for="a-ter">${t('f.terrain')}</label><select id="a-ter" name="terrain"><option value="">${t('common.all')}</option><option value="highway">${t('v.highway')}</option><option value="mixed">${t('v.mixed')}</option><option value="offroad">${t('v.offroad')}</option></select></div>
        <div class="f" data-sf="lubricants" hidden><label for="a-ltype">${t('f.type')}</label><select id="a-ltype" name="ltype"><option value="">${t('common.all')}</option>${['engine', 'hydraulic', 'gear', 'turbine', 'gas-engine', 'compressor', 'circulating', 'slideway'].map((v) => h`<option value="${v}">${t('v.' + v)}</option>`)}</select></div>
        <div class="f" data-sf="lubricants" hidden><label for="a-visc">${t('adv.visc')}</label><input id="a-visc" name="visc" placeholder="15W-40, ISO VG 46" autocomplete="off"></div>
        <div class="f" data-sf="lubricants" hidden><label for="a-oem">${t('adv.oem')} <small>${t('common.optional')}</small></label><input id="a-oem" name="oem" placeholder="API CK-4" autocomplete="off"></div>
        <div class="f" data-sf="grease" hidden><label for="a-nlgi">${t('adv.nlgi')}</label><input id="a-nlgi" name="nlgi" placeholder="NLGI 2, bucket pins" autocomplete="off"></div>
        <div class="f" data-sf="batteries" hidden><label for="a-volt">${t('adv.voltage')}</label><input id="a-volt" name="volt" placeholder="12 V 100 Ah" autocomplete="off"></div>
        <p class="small muted">${t('adv.specNote')}</p>
      </div>
      <button class="btn btn-primary" type="submit">${C.icon('search')}<span>${t('adv.find')}</span></button>
    </form>
    <div class="adv-results" data-adv-results aria-live="polite"></div>
  </div>
</div></section>`;
  return { path: 'tools/advisor/', html: page({ title: t('adv.title'), description: t('adv.intro'), path: 'tools/advisor/', section: 'tools', body, scripts: ['advisor.js'], bundle: true }) };
}

function compare() {
  const body = h`
${C.pageHead({ crumbs: crumb(t('cmp.title'), 'tools/compare/'), h1: t('cmp.title'), lead: t('cmp.intro'), cls: 'ph-compact' })}
<section class="sec compare" data-compare-page><div class="wrap">
  <div class="cmp-picker">
    <label for="cmp-add">${t('cmp.add')}</label>
    <select id="cmp-add" data-cmp-add><option value="">${t('adv.select')}</option></select>
    <label class="chk"><input type="checkbox" data-only-diff><span>${t('cmp.onlyDiff')}</span></label>
  </div>
  <div class="cmp-msg" data-cmp-msg role="status"></div>
  <div class="cmp-table-wrap" data-cmp-out></div>
  <p class="small muted">${t('cmp.note')}</p>
  <div class="actions" data-cmp-actions hidden><a class="btn btn-wa" data-wa data-cmp-wa href="#" target="_blank" rel="noopener">${C.icon('chat')}<span>${t('wa.comparison')}</span></a></div>
</div></section>`;
  return { path: 'tools/compare/', html: page({ title: t('cmp.title'), description: t('cmp.intro'), path: 'tools/compare/', section: 'tools', body, scripts: ['compare.js'], bundle: true }) };
}

// ---- Calculators: one template, field lists per calculator ----
const num = (name, label, opts = {}) => h`<div class="f${opts.adv ? ' adv' : ''}"><label for="c-${name}">${label}${opts.req ? '' : h` <small>${t('common.optional')}</small>`}</label><input id="c-${name}" name="${name}" type="number" inputmode="decimal" min="0" step="any"${opts.req ? raw(' required') : ''}${opts.value !== undefined ? h` value="${opts.value}"` : ''} aria-describedby="c-${name}-e"><p class="f-err" id="c-${name}-e" hidden></p></div>`;

function calcPage(slug, key, fields) {
  const c = PG.calc[key];
  const body = h`
${C.pageHead({ crumbs: crumb(L(c.title), `tools/${slug}/`), h1: L(c.title), lead: L(c.lead), cls: 'ph-compact' })}
<section class="sec calc" data-calc="${key}"><div class="wrap calc-grid">
  <form class="calc-form" novalidate data-calc-form>
    ${fields}
    <div class="calc-btns"><button type="reset" class="btn btn-ghost" data-calc-reset>${t('btn.reset')}</button></div>
  </form>
  <div class="calc-out">
    <h2>${t('calc.results')}</h2>
    <div data-calc-results aria-live="polite"><p class="muted">${t('calc.fill')}</p></div>
    <div class="calc-chart" data-calc-chart></div>
    <p class="disclaimer">${t('calc.disclaimer')}</p>
    <div class="actions"><a class="btn btn-wa" data-wa data-calc-wa href="${wa.msg.general(`tools/${slug}/`)}" target="_blank" rel="noopener">${C.icon('chat')}<span>${t('wa.results')}</span></a><button type="button" class="btn btn-ghost" data-print>${C.icon('print')}<span>${t('btn.print')}</span></button></div>
    <details class="formula"><summary>${t('calc.formula')}</summary><p>${L(c.formula)}</p></details>
  </div>
</div></section>`;
  return { path: `tools/${slug}/`, html: page({ title: L(c.title), description: L(c.lead), path: `tools/${slug}/`, section: 'tools', body, scripts: ['calc-core.js', 'calc.js'], bundle: true }) };
}

function tireCalc() {
  const c = PG.calc.tire;
  const side = (k) => h`<fieldset class="calc-side"><legend>${t(k === 'a' ? 'calc.current' : 'calc.alternative')}</legend>
    ${num(`price_${k}`, L(c.price), { req: true })}${num(`life_${k}`, h`${L(c.life)} <span data-unit></span>`, { req: true })}
    <details class="adv-in"><summary>${t('calc.advanced')}</summary>${num(`install_${k}`, L(c.install))}${num(`retread_${k}`, L(c.retread))}${num(`retreadLife_${k}`, L(c.retreadLife))}${num(`residual_${k}`, L(c.residual))}${num(`downtime_${k}`, L(c.downtime))}</details>
  </fieldset>`;
  const fields = h`<fieldset class="seg-f"><legend>${t('calc.inputs')}</legend>
      <label class="seg-o"><input type="radio" name="mode" value="km" checked><span>${L(c.modeRoad)}</span></label>
      <label class="seg-o"><input type="radio" name="mode" value="h"><span>${L(c.modeMine)}</span></label>
    </fieldset>
    <div class="calc-common">${num('positions', L(c.positions), { req: true, value: 10 })}${num('units', L(c.units), { req: true, value: 1 })}${num('annual', L(c.annual), { req: true })}</div>
    <div class="calc-sides">${side('a')}${side('b')}</div>`;
  return calcPage('tire-cost', 'tire', fields);
}
function lubeCalc() {
  const c = PG.calc.lube;
  const side = (k) => h`<fieldset class="calc-side"><legend>${t(k === 'a' ? 'calc.current' : 'calc.alternative')}</legend>
    ${num(`price_${k}`, L(c.price), { req: true })}${num(`interval_${k}`, L(c.interval), { req: true })}
    <p class="f-warn" data-interval-warn hidden>${L(c.intervalWarn)}</p>
  </fieldset>`;
  const fields = h`<div class="f"><label for="c-app">${L(c.app)}</label><select id="c-app" name="app"><option value="engine">${L(c.appEngine)}</option><option value="hydraulic">${L(c.appHydraulic)}</option><option value="gear">${L(c.appGear)}</option><option value="other">${L(c.appOther)}</option></select></div>
    <div class="calc-common">${num('capacity', L(c.capacity), { req: true })}${num('hours', L(c.hours), { req: true })}${num('units', L(c.units), { req: true, value: 1 })}</div>
    <div class="calc-sides">${side('a')}${side('b')}</div>
    <details class="adv-in"><summary>${t('calc.advanced')}</summary><div class="calc-common">${num('filter', L(c.filter))}${num('labour', L(c.labour))}${num('disposal', L(c.disposal))}${num('downHours', L(c.downHours))}${num('downRate', L(c.downRate))}${num('analysis', L(c.analysis))}${num('samples', L(c.samples))}</div></details>`;
  return calcPage('lubricant-cost', 'lube', fields);
}
function batteryCalc() {
  const c = PG.calc.battery;
  const side = (k) => h`<fieldset class="calc-side"><legend>${t(k === 'a' ? 'calc.current' : 'calc.alternative')}</legend>${num(`price_${k}`, L(c.price), { req: true })}${num(`life_${k}`, L(c.life), { req: true })}${num(`install_${k}`, L(c.install))}</fieldset>`;
  const fields = h`<div class="calc-common">${num('perUnit', L(c.perUnit), { req: true, value: 1 })}${num('units', L(c.units), { req: true, value: 1 })}</div><div class="calc-sides">${side('a')}${side('b')}</div>`;
  return calcPage('battery-cost', 'battery', fields);
}

// ---- Knowledge center ----
function resources() {
  const docs = sources.filter((s) => s.public && s.type === 'tds');
  const body = h`
${C.pageHead({ crumbs: [{ label: t('nav.tools'), href: 'tools/' }, { label: L(T.knowledgeH), href: 'resources/' }], h1: L(T.knowledgeH), lead: L(T.knowledgeLead), cls: 'ph-compact' })}
<section class="sec kc" data-kc><div class="wrap">
  <div class="search kc-search"><label class="sr-only" for="kq">${L(T.searchPh)}</label>${C.icon('search')}<input id="kq" type="search" placeholder="${L(T.searchPh)}" data-kq></div>
  <div class="kc-grid">
    <div>
      <ul class="guide-list">${articles.map((a) => h`<li data-kc-item data-text="${(L(a.title) + ' ' + L(a.summary)).toLowerCase()}"><a href="${u(`resources/${a.slug}/`)}"><span class="tag">${L(categories.find((c) => c.slug === a.topic).name)}</span><strong>${L(a.title)}</strong><span>${L(a.summary)}</span>${C.icon('arrow')}</a></li>`)}</ul>
    </div>
    <aside>
      <h2>${L(T.docsH)}</h2>
      <ul class="docs">
        <li data-kc-item data-text="${L(T.catalogDoc).toLowerCase()}"><a href="${wa.link([t('msg.hello'), L(T.catalogDoc)])}" target="_blank" rel="noopener" data-wa>${C.icon('doc')}<span>${L(T.catalogDoc)}<small>${L(T.catalogDocNote)}</small></span>${C.icon('chat')}</a></li>
        ${docs.map((d) => h`<li data-kc-item data-text="${d.title.toLowerCase()}"><a href="${d.url}" target="_blank" rel="noopener">${C.icon('doc')}<span>${d.title}<small>${d.manufacturer}</small></span>${C.icon('ext')}</a></li>`)}
      </ul>
      <p class="small muted">${L(T.docsNote)}</p>
    </aside>
  </div>
  <p class="empty" data-kc-empty hidden>${t('catalog.empty')}</p>
</div></section>`;
  return { path: 'resources/', html: page({ title: L(T.knowledgeH), description: L(T.knowledgeLead), path: 'resources/', section: 'tools', body, scripts: ['resources.js'] }) };
}

function article(a) {
  const path = `resources/${a.slug}/`;
  const src = a.sources.map((s) => sources.find((x) => x.id === s)).filter((s) => s && s.public && s.url);
  const body = h`
${C.pageHead({ crumbs: [{ label: L(T.knowledgeH), href: 'resources/' }, { label: L(a.title), href: path }], h1: L(a.title), lead: L(a.summary), cls: 'ph-compact' })}
<article class="sec prose"><div class="wrap prose-w">
  ${L(a.body).map((b) => (b.h ? h`<h2>${b.h}</h2>` : b.list ? h`<ul>${b.list.map((x) => h`<li>${x}</li>`)}</ul>` : h`<p>${b.p}</p>`))}
  ${src.length ? h`<h2>${t('spec.source')}</h2><ul class="docs">${src.map((s) => h`<li><a href="${s.url}" target="_blank" rel="noopener">${C.icon('doc')}<span>${s.title}</span>${C.icon('ext')}</a></li>`)}</ul>` : ''}
  <div class="actions">${C.waBtn(t('wa.technical'), wa.link([t('msg.hello'), L(a.title), '', `${t('msg.page')}: ${ctx.abs(path)}`]))}</div>
</div></article>`;
  return { path, html: page({ title: L(a.title), description: L(a.summary), path, section: 'tools', body }) };
}

// Phase 2 tools. Not built publicly: build.js includes this file only with PHASE2=1.
module.exports = () => [hub(), advisor(), compare(), tireCalc(), lubeCalc(), batteryCalc()];

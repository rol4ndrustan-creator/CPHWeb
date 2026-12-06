// Industries, Technical Services and Contact.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');
const { L, t, s } = require('../lib/i18n');
const wa = require('../lib/wa');
const C = require('../lib/components');
const { page } = require('../lib/layout');
const PG = require('../../data/content/pages.json');
const industries = require('../../data/industries.json');
const services = require('../../data/services.json');
const branches = require('../../data/branches.json');
const company = require('../../data/company.json');
const SITE = require('../../data/i18n/site.json');
const mocks = require('../lib/mocks');
const SHOW = require('../../data/content/svc-show.json');
const SG = require('../lib/svcgroups');
const IG = require('../lib/indgroups');
const GROUPS = SG.GROUPS;
const CASES = require('../../data/content/cases.json');
// Service lists come either as {en:[...]} or as [{en:...}]
const all = (v) => (Array.isArray(v) ? v.map((x) => L(x)) : L(v));
const first = (v) => all(v)[0];
const FIELD_BY_GROUP = { tires: ['haul-road-tires', 'dual-tire-cuts'], lubrication: ['wheel-bearing-trial', 'heat-transfer-oil', 'stone-crusher', 'excavator'], 'site-support': ['mini-hydro', 'stone-crusher', 'excavator'] };
const BEN_BY_SVC = { 'tire-management': 'data', 'cost-analysis': 'data', 'lubricant-analysis': 'oil', 'field-support': 'field', 'lubricant-selection': 'oem', 'lubrication-management': 'oem', 'engineering-services': 'plan', 'plant-study': 'plan', training: 'field' };
const nf = (n) => new Intl.NumberFormat(ctx.LANGS[ctx.lang].html).format(n);
const svcIcon = { 'tire-management': 'gauge', 'lubricant-analysis': 'flask', 'lubricant-selection': 'drop', 'cost-analysis': 'gauge', 'engineering-services': 'cog', 'lubrication-management': 'drop', 'plant-study': 'factory', training: 'users', 'field-support': 'wrench' };
// Icon for an operating challenge, chosen from its English wording.
const chIcon = (en) => [[/heat|temperature|hot/i, 'thermo'], [/dust|water|moisture|contamin|ingress|humid|salt|corros/i, 'drop'], [/cut|impact|rock|puncture|damage/i, 'shield'],
  [/load|overload|weight|heavy/i, 'mountain'], [/downtime|stop|outage|continuous|24/i, 'gauge'], [/stock|supply|lead time|delivery|availability/i, 'box'], [/fuel|cost|budget/i, 'gauge'], [/road|distance|route|haul/i, 'route']]
  .reduce((r, [re, ic]) => r || (re.test(en) ? ic : null), null) || 'cog';
const categories = require('../../data/categories.json');
const products = require('../../data/products.json').filter((p) => p.publish === 'live');
const u = (p) => ctx.url(p);
const pad = (n) => String(n).padStart(2, '0');

// ---------------- Industries ----------------
// One page for all industries: a selector shows only what differs per industry
// (problem, equipment, products, services, branches); what is shared appears once.
const IND_ICON = { mining: 'mountain', smelters: 'flame', logistics: 'truck', construction: 'cog', manufacturing: 'factory', power: 'bolt', plantation: 'leaf', ports: 'anchor', rental: 'key' };

function indPanel(i, n) {
  const items = products.filter((p) => p.industries.includes(i.slug));
  const pick = ['tires', 'lubricants', 'grease', 'batteries'].map((c) => items.find((p) => p.category === c && p.image)).filter(Boolean)
    .concat(items.filter((p) => p.image)).filter((p, k, arr) => arr.indexOf(p) === k).slice(0, 4);
  const svc = services.filter((x) => i.services.includes(x.slug));
  const br = i.branches.map((x) => branches.find((b) => b.slug === x)).filter(Boolean);
  const msg = wa.msg.industry(L(i.name), `industries/${IG.groupOf(i.slug).slug}/`);
  return h`<div class="ind-panel svc-show" id="${i.slug}" role="tabpanel" aria-labelledby="tab-${i.slug}" data-ind-panel${n ? '' : raw(' data-first')}>
  <div class="svc-show-copy">
    <p class="idx">${String(n + 1).padStart(2, '0')} · ${L(i.name)}</p>
    <h2 class="h-l" style="margin:18px 0 16px">${L(i.h1)}</h2>
    <p class="lede ind-intro">${L(i.intro)}</p>
    <div class="svc-prob"><p class="k">${s('svc.probH')}</p><p>${L(i.environment)}</p></div>
    <ul class="ch-mini">${i.challenges.map((c) => h`<li><span class="ch-ic sm">${C.icon(chIcon(c.en))}</span><span>${L(c)}</span></li>`)}</ul>
    <p class="k" style="margin:24px 0 10px">${s('ind.eqH')}</p>
    <ul class="eq-chips">${L(i.equipment).map((e) => h`<li>${C.icon(IND_ICON[i.slug] || 'truck')}<span>${e}</span></li>`)}</ul>
  </div>
  <div class="mock-stage pkg-stage">
    <div class="mock pkg">
      <div class="mk-head" data-a style="--i:0"><div><p class="mk-t">${s('ind.pkgH', { name: L(i.name) })}</p><p class="mk-s">${L(i.equipment).slice(0, 3).join(' · ')}</p></div></div>
      <p class="mk-l" data-a style="--i:1">${s('ind.svcPkg')}</p>
      <ul class="pkg-svc">${svc.map((x, k) => h`<li data-a style="--i:${k + 2}"><a href="${SG.href(x.slug)}"><span class="ch-ic sm">${C.icon(svcIcon[x.slug] || 'wrench')}</span><span><strong>${L(x.name)}</strong><small>${L(SHOW[x.slug] ? SHOW[x.slug].h : x.summary)}</small></span>${C.icon('arrow')}</a></li>`)}</ul>
      <p class="mk-l" data-a style="--i:5">${s('ind.needsH')}</p>
      <ul class="pkg-needs" data-a style="--i:6">${L(i.needs).map((e) => h`<li>${C.icon('check')}<span>${e}</span></li>`)}</ul>
      <div class="pkg-foot" data-a style="--i:7">
        <div><p class="mk-l">${s('ind.servedFrom')}</p><p class="pkg-br">${br.map((b) => h`<span>${C.icon('pin')}${b.city}</span>`)}</p></div>
        ${C.waBtn(s('ind.discuss'), msg, 'red')}
      </div>
    </div>
  </div>
  ${offer(i, items)}
  ${i.slug === 'mining' ? h`${require('../lib/lubemap').lubeMap('lm-' + i.slug)}${require('../lib/cases').caseStudies()}` : ''}
</div>`;
}

// What CPH supplies for this industry, by product family, with the matching models.
function offer(i, items) {
  const fam = [
    { cats: ['tires'], name: L(categories.find((c) => c.slug === 'tires').name), text: L(i.tireApps), icon: 'gauge' },
    { cats: ['lubricants', 'grease'], name: `${L(categories.find((c) => c.slug === 'lubricants').name)} · ${L(categories.find((c) => c.slug === 'grease').name)}`, text: L(i.lubeApps), icon: 'drop' },
    { cats: ['batteries'], name: L(categories.find((c) => c.slug === 'batteries').name), text: null, icon: 'bolt' },
  ].map((f) => ({ ...f, list: items.filter((p) => f.cats.includes(p.category)) })).filter((f) => f.list.length);
  return h`<div class="ind-offer">
    <div class="ind-offer-head"><p class="idx">${s('ind.prodH')}</p><a class="link" href="${`${u('products/')}?industry=${i.slug}`}">${s('ind.seeAll')}${C.icon('arrow')}</a></div>
    <div class="offer-cols n${fam.length}">${fam.map((f) => h`<section class="offer-col">
      <header><span class="ch-ic sm">${C.icon(f.icon)}</span><div><h3>${f.name}</h3></div></header>
      ${f.text ? h`<p>${f.text}</p>` : ''}
      <ul>${f.list.slice(0, 4).map((p) => h`<li><a href="${u(`products/${p.category}/${p.slug}/`)}"><span class="oc-img">${C.productVisual(p)}</span><span><small>${C.brandName(p.brand)} · ${C.groupName(p)}</small><strong>${p.model}</strong></span></a></li>`)}</ul>
      ${f.list.length > 4 ? h`<a class="link oc-more" href="${u(`products/${f.cats[0]}/`)}?industry=${i.slug}">${s('ind.more')}${C.icon('arrow')}</a>` : ''}
    </section>`)}</div>
  </div>`;
}

// Shared once per group page: sourced stats and benefit cards.
function benefitsBlock() {
  const B = SITE.ind.ben;
  const cities = branches.map((b) => b.city).join(', ');
  const stats = [[nf(new Date().getFullYear() - company.origin.year), 'ind.stYears'], [nf(products.length), 'ind.stTotal'], [nf(branches.length), 'ind.stLoc'], [nf(industries.length), 'ind.stInd']];
  return h`<section class="sec"><div class="wrap">
  ${C.sectionHead(s('ind.benH'), null, null, s('ind.benIdx'))}
  <ul class="stat-row four">${stats.map(([n, k]) => h`<li class="rv"><b data-countup>${n}</b><span>${s(k)}</span></li>`)}</ul>
  <ul class="ben-cards">${['stock', 'oem', 'data', 'oil'].map((k, n) => h`<li class="rv rv-d${n % 3 + 1}"><span class="ch-ic">${C.icon(B[k].icon)}</span><h3>${L(B[k].t)}</h3><p>${L(B[k].d).replace('{cities}', cities)}</p></li>`)}</ul>
</div></section>`;
}

function industriesHub() {
  const path = 'industries/';
  const body = h`${C.pageHead({ crumbs: [{ label: s('nav.industries'), href: path }], h1: s('home.industriesH'), lead: s('home.industriesLead'), photo: 'kendari-tire-yard', actions: C.waBtn(s('common.waTech'), wa.msg.general(path), 'red') })}
<section class="sec"><div class="wrap">
  ${C.sectionHead(s('ind.grpIdx'), null, null, '01')}
  <div class="grp-cards ind-grp">${IG.GROUPS.map((g, n) => h`<a class="grp-card rv rv-d${n + 1}" href="${u(`industries/${g.slug}/`)}">
    <span class="ch-ic">${C.icon(g.icon)}</span>
    <h2>${L(g.name)}</h2>
    <p>${L(g.lead)}</p>
    <ul>${g.industries.map((x) => h`<li>${C.icon(IND_ICON[x])}<span>${L(industries.find((y) => y.slug === x).name)}</span></li>`)}</ul>
    <span class="grp-tool">${C.icon(g.tool === 'needs' ? 'chat' : 'gauge')}${L(g.toolH)}</span>
    <span class="link">${s('common.learnMore')}${C.icon('arrow')}</span>
  </a>`)}</div>
</div></section>
${benefitsBlock()}
<section class="sec light2"><div class="wrap">
  ${C.sectionHead(s('ind.flowH'), null, null, s('ind.flowIdx'))}
  <ol class="flow flow-4" data-flow>${SITE.ind.flow.map((f, k) => h`<li class="rv rv-d${k % 3 + 1}"><span class="flow-ic">${C.icon(f.icon)}</span><span class="flow-n">${String(k + 1).padStart(2, '0')}</span><h3>${L(f.t)}</h3><p>${L(f.d)}</p></li>`)}</ol>
</div></section>
<script>(function(){var m=${raw(JSON.stringify(Object.fromEntries(industries.map((i) => [i.slug, IG.href(i.slug)]))))},k=location.hash.slice(1);if(m[k])location.replace(m[k]);})();</script>`;
  return { path, html: page({ title: s('nav.industries'), description: s('home.industriesLead'), path, section: 'industries', body }) };
}

const C3 = (k, v) => s(`calc3.${k}`, v);
const range = (k, label, val, max) => h`<label class="cf cf-range"><span>${label} <output data-ro="${k}">${val}%</output></span><input type="range" min="0" max="${max}" step="5" value="${val}" data-k="${k}"></label>`;

function indTool(g) {
  const msgOf = (k) => encodeURIComponent([t('msg.hello'), C3(k), ''].join('\n'));
  if (g.tool === 'down') return h`<form class="calc" data-calc="down" data-wa="${wa.NUMBER}" data-msg="${msgOf('msgDown')}" data-up="${C2('saveUp')}" data-down="${C2('saveDown')}" onsubmit="return false">
    <div class="calc-in">
      <fieldset><legend>${C2('fleet')}</legend>${field('val', C3('dVal'), 50000000)}${field('hrs', C3('dHrs'), 6)}${field('n', C3('dN'), 12)}</fieldset>
      ${range('cut', C3('dCut'), 25, 80)}
      <p class="small muted" style="margin:0">${C3('dNote')}</p>
    </div>
    <div class="calc-out" aria-live="polite">
      <div class="co-pair">${out('per', C3('dPer'), 'a')}${out('n2', C3('dN') + ' · ' + C3('after'), 'b')}</div>
      <div class="co-bars" aria-hidden="true"><span><i class="ba" data-bar="a"></i><em>${C3('dYear')} · ${C3('now')}</em><b data-o="y1">–</b></span><span><i class="bb" data-bar="b"></i><em>${C3('dYear')} · ${C3('after')}</em><b data-o="y2">–</b></span></div>
      <div class="co-big"><span>${C2('save')}</span><b data-o="sv">–</b><em data-o="svp"></em></div>
      <p class="small">${C2('est')}</p>
      <a class="btn btn-wa" href="#" data-send target="_blank" rel="noopener">${C.icon('chat')}<span>${C2('send')}</span></a>
    </div>
    <a class="calc-sticky" href="#" data-jump aria-hidden="true" tabindex="-1"><span>${C2('save')}</span><b data-mini>–</b><em data-mini-p></em></a>
  </form>`;
  if (g.tool === 'budget') return h`<form class="calc" data-calc="budget" data-wa="${wa.NUMBER}" data-msg="${msgOf('msgBudget')}" data-up="${C2('saveUp')}" data-down="${C2('saveDown')}" onsubmit="return false">
    <div class="calc-in">
      <fieldset class="calc-fleet"><legend>${C2('fleet')}</legend>${field('n', C3('bUnits'), 30)}${field('t', C3('bTyres'), 10)}${field('km', C3('bKm'), 80000)}</fieldset>
      <div class="calc-ab">${field('life', C3('bLife'), 70000)}${field('price', C3('bPrice'), 3500000)}</div>
      ${range('up', C3('bUp'), 15, 50)}
    </div>
    <div class="calc-out" aria-live="polite">
      <div class="co-pair">${out('t1', C3('bNeed') + ' · ' + C3('now'), 'a')}${out('t2', C3('bNeed') + ' · ' + C3('after'), 'b')}</div>
      <div class="co-bars" aria-hidden="true"><span><i class="ba" data-bar="a"></i><em>${C3('bCost')} · ${C3('now')}</em><b data-o="y1">–</b></span><span><i class="bb" data-bar="b"></i><em>${C3('bCost')} · ${C3('after')}</em><b data-o="y2">–</b></span></div>
      <div class="co-big"><span>${C2('save')}</span><b data-o="sv">–</b><em data-o="svp"></em></div>
      <p class="small">${C2('est')}</p>
      <a class="btn btn-wa" href="#" data-send target="_blank" rel="noopener">${C.icon('chat')}<span>${C2('send')}</span></a>
    </div>
    <a class="calc-sticky" href="#" data-jump aria-hidden="true" tabindex="-1"><span>${C2('save')}</span><b data-mini>–</b><em data-mini-p></em></a>
  </form>`;
  // Fleet needs builder: units with quantities + what is needed -> WhatsApp text
  const eq = [...new Set(g.industries.flatMap((x) => L(industries.find((y) => y.slug === x).equipment)))].slice(0, 10);
  const needs = [...categories.map((c) => L(c.name)), C3('nTech')];
  return h`<form class="calc calc-req" data-req data-wa="${wa.NUMBER}" data-head="${C3('msgFleet')}" data-l-site="${C2('rSite')}" data-l-units="${C3('lUnits')}" data-l-need="${C3('lNeed')}" data-l-company="${C2('rCompany')}" data-page="${ctx.abs(`industries/${g.slug}/`)}" onsubmit="return false">
    <div class="calc-in">
      <fieldset><legend>${C3('nUnits')}</legend><div class="eq-rows">${eq.map((e, k) => h`<label class="eq-row"><input type="checkbox" data-unit value="${e}"${k < 2 ? raw(' checked') : ''}><span>${e}</span><input type="text" inputmode="numeric" data-qty aria-label="${C3('nQty')}: ${e}" placeholder="${C3('nQty')}" value="${k === 0 ? '12' : k === 1 ? '4' : ''}"></label>`)}</div></fieldset>
      <fieldset><legend>${C3('nNeed')}</legend><div class="need-chips">${needs.map((n, k) => h`<label class="need"><input type="checkbox" data-need value="${n}"${k < 2 ? raw(' checked') : ''}><span>${n}</span></label>`)}</div></fieldset>
      <div class="calc-ab">
        <label class="cf cf-sel"><span>${C2('rSite')}</span><select data-r="site">${branches.map((b) => h`<option>${b.city}</option>`)}<option>${C2('rOther')}</option></select></label>
        <label class="cf"><span>${C2('rCompany')} <small class="muted">(${t('common.optional')})</small></span><input data-r="company" autocomplete="organization"></label>
      </div>
      <label class="cf"><span>${C2('rNotes')} <small class="muted">(${t('common.optional')})</small></span><textarea data-r="notes" rows="2" placeholder="${C2('rNotesPh')}"></textarea></label>
    </div>
    <div class="calc-out">
      <p class="k" style="color:#B4B7BC">${C2('rPreview')}</p>
      <div class="req-bubble"><pre data-preview></pre></div>
      <p class="f-err" data-err hidden>${C2('rPick')}</p>
      <a class="btn btn-wa" href="#" data-send target="_blank" rel="noopener">${C.icon('chat')}<span>${C2('rOpen')}</span></a>
      <p class="small">${s('common.waNote')}</p>
    </div>
  </form>`;
}

function industryGroup(g, n) {
  const path = `industries/${g.slug}/`;
  const list = g.industries.map((x) => industries.find((y) => y.slug === x));
  const msg = wa.msg.industry(L(g.name), path);
  const body = h`${C.pageHead({ crumbs: [{ label: s('nav.industries'), href: 'industries/' }, { label: L(g.short), href: path }], h1: L(g.name), lead: L(g.lead), photo: list[0].photo, actions: h`${C.btn(s('ind.toolBtn'), '#tool', 'red', 'arrow')}${C.waBtn(s('common.waTech'), msg, 'line')}` })}
<section class="sec light2"><div class="wrap">
  ${C.sectionHead(s('ind.inGroup'), null, null, String(list.length).padStart(2, '0'))}
  <div class="ind-tabs" role="tablist" aria-label="${s('ind.inGroup')}" data-ind-tabs>${list.map((i, k) => h`<a class="ind-tab" role="tab" id="tab-${i.slug}" href="#${i.slug}" aria-controls="${i.slug}" aria-selected="${k ? 'false' : 'true'}">${C.icon(IND_ICON[i.slug] || 'truck')}<span>${L(i.name)}</span></a>`)}</div>
  <div class="ind-panels">${list.map(indPanel)}</div>
</div></section>
<section class="sec dark grain" id="tool"><div class="wrap">
  <div class="tool-head"><p class="idx rv">${s('svc.toolIdx')}</p><h2 class="h-l rv" style="margin:18px 0 14px">${L(g.toolH)}</h2><p class="lede rv" style="max-width:60ch">${L(g.toolLead)}</p></div>
  ${indTool(g)}
</div></section>
${benefitsBlock()}`;
  return { path, html: page({ title: L(g.name), description: L(g.lead), path, section: 'industries', body, ctaMsg: msg }) };
}

const sim = (def, max, head, res, note) => h`<div class="sim rv" data-sim data-def="${def}">
      <p class="sim-q">${s(head)} <output class="sim-in">${def}%</output></p>
      <input type="range" min="0" max="${max}" step="5" value="${def}" aria-label="${s(head)}">
      <div class="sim-bars" aria-hidden="true"><span class="sim-b now"><i style="height:100%"></i><em>${s('ind.simNow')}</em></span><span class="sim-b after"><i></i><em>${s('ind.simAfter')}</em></span></div>
      <p class="sim-r">${s(res)}</p>
      <p class="sim-out" aria-live="polite">−<b>0</b>%</p>
      ${note ? h`<p class="small muted" style="margin:0">${s(note)}</p>` : ''}
    </div>`;

// Old per-industry addresses: a small page that forwards to the industry's section.
function industryStub(i) {
  const path = `industries/${i.slug}/`;
  const to = IG.href(i.slug);
  return { path, stub: true, html: `<!doctype html><html lang="${ctx.LANGS[ctx.lang].html}"><head><meta charset="utf-8"><title>${L(i.name)} | CPH</title><meta name="robots" content="noindex"><link rel="canonical" href="${ctx.abs(`industries/${IG.groupOf(i.slug).slug}/`)}"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)})</script></head><body><p><a href="${to}">${L(i.name)}</a></p></body></html>` };
}

// ---------------- Technical services ----------------
function servicesHub() {
  const path = 'services/';
  const S = PG.solutions;
  const body = h`${C.pageHead({ crumbs: [{ label: s('nav.services'), href: path }], h1: s('svc.h1'), lead: s('svc.lead'), photo: 'kendari-drum-hall', actions: C.waBtn(s('common.waTech'), wa.msg.general(path), 'red') })}
<section class="sec"><div class="wrap">
  ${C.sectionHead(s('svc.hubIdx'), null, null, '01')}
  <div class="grp-cards">${GROUPS.map((g, n) => h`<a class="grp-card rv rv-d${n + 1}" href="${u(`services/${g.slug}/`)}">
    <span class="ch-ic">${C.icon(g.icon)}</span>
    <h2>${L(g.name)}</h2>
    <p>${L(g.lead)}</p>
    <ul>${g.services.map((x) => h`<li>${C.icon('check')}<span>${L(services.find((y) => y.slug === x).name)}</span></li>`)}</ul>
    <span class="grp-tool">${C.icon(g.tool === 'request' ? 'chat' : 'gauge')}${g.tool === 'request' ? s('svc.reqBtn') : s('svc.toolBtn')}</span>
    <span class="link">${s('common.learnMore')}${C.icon('arrow')}</span>
  </a>`)}</div>
</div></section>
<section class="sec" aria-labelledby="fr-h" id="field"><div class="wrap">
  ${C.sectionHead(s('fr.h'), s('fr.lead'), null, '02 · ' + s('fr.idx'), 'fr-h')}
  ${require('../lib/field').fieldReports()}
</div></section>
<section class="sec light2" aria-labelledby="act-h"><div class="wrap">
  ${C.sectionHead(s('svc.actH'), s('svc.actLead'), null, '03 · ' + s('svc.actIdx'), 'act-h')}
  <ul class="svc-act">${services.map((x, n) => { const g = GROUPS.find((gg) => gg.services.includes(x.slug)); return h`<li class="rv rv-d${(n % 3) + 1}">
    <a href="${u(`services/${g.slug}/`)}#${x.slug}">
      <span class="ch-ic">${C.icon(svcIcon[x.slug] || 'wrench')}</span>
      <h3>${L(x.name)}</h3>
      <dl><div><dt>${s('svc.weDo')}</dt><dd>${first(x.expect)}</dd></div><div><dt>${s('svc.youGet')}</dt><dd>${first(x.outputs)}</dd></div></dl>
    </a></li>`; })}</ul>
</div></section>
<section class="sec graphite grain" aria-labelledby="deliv-h"><div class="wrap">
  ${C.sectionHead(s('svc.delivH'), s('svc.delivLead'), null, '04 · ' + s('svc.delivIdx'), 'deliv-h')}
  <div class="svc-deliv">${['tire-management', 'lubricant-analysis', 'cost-analysis', 'training'].map((slug) => { const x = services.find((y) => y.slug === slug); const g = GROUPS.find((gg) => gg.services.includes(slug)); return h`<a class="svc-deliv-i rv" href="${u(`services/${g.slug}/`)}#${slug}">
    <figure class="mock-stage" data-show role="img" aria-label="${s('svc.sample')}: ${L(SHOW[slug].h)}"><div aria-hidden="true">${raw(mocks(slug))}</div></figure>
    <span class="svc-deliv-t"><b>${L(x.name)}</b><span>${all(x.outputs).join(' · ')}</span></span>
  </a>`; })}</div>
  <p class="small" style="margin-top:20px;opacity:.7">${s('svc.sampleNote')}</p>
</div></section>
<section class="sec" aria-labelledby="save-h"><div class="wrap">
  ${C.sectionHead(s('svc.saveH'), s('svc.proofNote'), null, '05 · ' + s('svc.proofIdx'), 'save-h')}
  <div class="est-block">
    <h3 class="est-h rv">${s('svc.estH')}</h3>
    <p class="est-lead rv">${s('svc.estLead')}</p>
    <div class="est-grid">${Object.entries(REAL).filter(([, r]) => r.proof.money).map(([slug, r], k) => { const pf = r.proof, m = money(pf.money), c = pf.cmp, g = GROUPS.find((gg) => gg.services.includes(slug)); return h`<a class="est-i" data-pf href="${u(`services/${g.slug}/`)}#${slug}" style="--i:${k}">
      <b class="est-n">${countUp(m.v, m.d, m.pre, m.suf)}</b><span class="est-y">${s('svc.pfYear')}</span>
      <strong>${L(pf.h)}</strong>
      <span class="est-c">${L(c.l)}: ${num(c.a.v)} → ${num(c.b.v)}${L(c.u) ? ' ' + L(c.u) : ''}</span>
      <span class="est-go">${L(services.find((y) => y.slug === slug).name)}${C.icon('arrow')}</span>
    </a>`; })}</div>
  </div>
  <h3 class="est-h rv" style="margin-top:56px">${s('svc.pubH')}</h3>
  <ul class="svc-proof">${CASES.map((c, n) => h`<li class="rv rv-d${n + 1}"><b>${c.stats[0].v}</b><span>${L(c.stats[0].l)}</span><small>${L(c.headline)} · ${c.product}</small></li>`)}</ul>
  ${require('../lib/cases').caseStudies({ head: false })}
  <div class="svc-calc rv">
    <div><h3>${s('svc.calcH')}</h3><p>${s('svc.calcLead')}</p></div>
    <p class="actions">${C.btn(s('svc.calcTire'), u('services/tires/') + '#tool', 'red', 'gauge')}${C.btn(s('svc.calcLube'), u('services/lubrication/') + '#tool', 'line', 'drop')}</p>
  </div>
</div></section>
<section class="sec graphite grain"><div class="wrap two">
  <div><p class="idx rv">06 · ${s('svc.howH')}</p><h2 class="h-l rv" style="margin:20px 0 24px">${L(S.workflowH)}</h2><p class="lede rv">${L(S.scope)}</p></div>
  <ol class="steps">${L(S.workflow).map((w) => h`<li class="rv">${w}</li>`)}</ol>
</div></section>`;
  return { path, html: page({ title: s('nav.services'), description: s('svc.lead'), path, section: 'services', body }) };
}

// One tab per service in the group: the problem, what we do on site, what you receive,
// the sample deliverable, and one real figure from a field report or benefit proposal.
const REAL = require('../../data/content/svc-real.json');
const LOC = { en: 'en-US', id: 'id-ID', zh: 'zh-CN' };
const num = (n, d = 0) => new Intl.NumberFormat(LOC[ctx.lang], { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
// Rupiah in millions, written the way each language says it.
function money(m) {
  if (ctx.lang === 'zh') return m >= 100 ? { v: m / 100, d: 2, pre: '', suf: ' 亿印尼盾' } : { v: m * 100, d: 0, pre: '', suf: ' 万印尼盾' };
  if (m >= 1000) return { v: m / 1000, d: 2, pre: 'Rp ', suf: ctx.lang === 'id' ? ' miliar' : ' billion' };
  return { v: m, d: m < 10 ? 2 : 1, pre: 'Rp ', suf: ctx.lang === 'id' ? ' juta' : ' million' };
}
const countUp = (v, d, pre = '', suf = '') => h`${pre ? h`<small class="cu">${pre}</small>` : ''}<span data-num="${v}" data-dec="${d}">${num(v, d)}</span>${suf ? h`<small class="cu">${suf}</small>` : ''}`;

function proof(pf) {
  if (pf.type === 'finding') return h`<aside class="pf pf-find" data-pf>
    <div class="pf-head"><p class="pf-tag">${s('svc.pfFind')}</p><h3>${L(pf.h)}</h3></div>
    <ul class="pf-list">${pf.items.map((x, k) => h`<li style="--i:${k}">${C.icon('info')}<span>${L(x)}</span></li>`)}</ul>
    <p class="pf-src">${L(pf.src)}</p>
  </aside>`;
  const c = pf.cmp, max = Math.max(c.a.v, c.b.v), u = L(c.u);
  const bar = (x, cls) => h`<div class="pf-row ${cls}"><span class="pf-rl">${L(x.l)}</span><span class="pf-track"><i style="--w:${(x.v / max * 100).toFixed(1)}%"></i></span><b>${countUp(x.v, c.dec)}${u ? ' ' + u : ''}</b></div>`;
  const m = pf.money ? money(pf.money) : null;
  return h`<aside class="pf ${pf.type === 'ebp' ? 'pf-ebp' : 'pf-field'}" data-pf>
    <div class="pf-head">
      <p class="pf-tag">${pf.type === 'ebp' ? s('svc.pfEbp') : s('svc.pfField')}</p>
      <h3>${L(pf.h)}</h3>
      ${m ? h`<p class="pf-big"><b>${countUp(m.v, m.d, m.pre, m.suf)}</b><span>${s('svc.pfYear')}</span></p>` : ''}
      ${pf.note ? h`<p class="pf-note">${L(pf.note)}</p>` : ''}
    </div>
    <div class="pf-body">
      <p class="pf-cl">${L(c.l)}</p>
      <div class="pf-cmp">${bar(c.a, 'a')}${bar(c.b, 'b')}</div>
      <ul class="pf-stats">${pf.stats.map((x) => h`<li><b>${countUp(x.n, x.dec || 0)}${L(x.u) ? h`<small> ${L(x.u)}</small>` : ''}</b><span>${L(x.l)}</span></li>`)}</ul>
    </div>
    <p class="pf-src">${L(pf.src)}</p>
  </aside>`;
}

function svcPanel(x, n) {
  const S = PG.solutions;
  const sh = SHOW[x.slug], r = REAL[x.slug];
  return h`<div class="ind-panel svc-show svc-real" id="${x.slug}" role="tabpanel" aria-labelledby="tab-${x.slug}" data-ind-panel data-show>
  <div class="svc-show-copy">
    <p class="idx">${String(n + 1).padStart(2, '0')} · ${L(x.name)}</p>
    <h2 class="h-l" style="margin:18px 0 24px">${L(sh.h)}</h2>
    <div class="svc-prob"><p class="k">${s('svc.probH')}</p><p>${L(sh.p)}</p></div>
    <p class="k svc-k">${s('svc.doH')}</p>
    <ol class="svc-do">${r.do.map((d, k) => h`<li style="--i:${k}"><span class="pt-n">${k + 1}</span><span>${L(d)}</span></li>`)}</ol>
    <p class="k svc-k">${s('svc.getH')}</p>
    <ul class="svc-get">${r.get.map(([tt, dd], k) => h`<li style="--i:${k}"><span class="ch-ic sm">${C.icon('doc')}</span><span><strong>${L(tt)}</strong><small>${L(dd)}</small></span></li>`)}</ul>
    <p class="small muted" style="margin-top:20px"><strong>${L(S.limitsH)}:</strong> ${L(x.limits)}</p>
  </div>
  <figure class="mock-stage" role="img" aria-label="${s('svc.sample')}: ${L(sh.h)}">
    <div aria-hidden="true">${raw(mocks(x.slug))}</div>
    <ol class="svc-pts svc-key">${sh.pts.map((pt, k) => h`<li data-pt="${k + 1}" tabindex="0"><span class="pt-n">${k + 1}</span><span>${L(pt)}</span></li>`)}</ol>
    <figcaption>${s('svc.sampleNote')}</figcaption>
  </figure>
  ${proof(r.proof)}
</div>`;
}

const field = (k, label, val) => h`<label class="cf"><span>${label}</span><input type="text" inputmode="numeric" autocomplete="off" data-k="${k}" value="${nf(val)}"></label>`;
const out = (k, label, cls = '') => h`<div class="co ${cls}"><span>${label}</span><b data-o="${k}">–</b></div>`;
const C2 = (k, v) => s(`calc2.${k}`, v);

function tool(g, msgBase) {
  if (g.tool === 'tire') return h`<form class="calc" data-calc="tire" data-wa="${wa.NUMBER}" data-up="${C2('saveUp')}" data-down="${C2('saveDown')}" data-msg="${msgBase}" onsubmit="return false">
    <div class="calc-in">
      <div class="calc-top"><label class="cf cf-sel"><span>${C2('unit')}</span><select data-k="unit"><option value="km" data-l="${C2('km')}">${C2('km')}</option><option value="h" data-l="${C2('hr')}">${C2('hr')}</option></select></label></div>
      <div class="calc-ab">
        <fieldset><legend><i class="sw sw-a"></i>${C2('tireA')}</legend>${field('pa', C2('price'), 4200000)}${field('fa', C2('fit'), 300000)}${field('la', C2('life'), 60000)}</fieldset>
        <fieldset><legend><i class="sw sw-b"></i>${C2('tireB')}</legend>${field('pb', C2('price'), 5000000)}${field('fb', C2('fit'), 300000)}${field('lb', C2('life'), 85000)}</fieldset>
      </div>
      <fieldset class="calc-fleet"><legend>${C2('fleet')}</legend>${field('pos', C2('pos'), 10)}${field('n', C2('units'), 20)}${field('yr', C2('annual'), 60000)}</fieldset>
    </div>
    <div class="calc-out" aria-live="polite">
      <div class="co-pair">${out('ca', raw(C2('perA', { u: `<span data-u>${C2('km')}</span>` })), 'a')}${out('cb', raw(C2('perB', { u: `<span data-u>${C2('km')}</span>` })), 'b')}</div>
      <div class="co-bars" aria-hidden="true"><span><i class="ba" data-bar="a"></i><em>${C2('yearA')}</em><b data-o="ya">–</b></span><span><i class="bb" data-bar="b"></i><em>${C2('yearB')}</em><b data-o="yb">–</b></span></div>
      <div class="co-big"><span>${C2('save')}</span><b data-o="sv">–</b><em data-o="svp"></em></div>
      <p class="small">${C2('est')}</p>
      <a class="btn btn-wa" href="#" data-send target="_blank" rel="noopener">${C.icon('chat')}<span>${C2('send')}</span></a>
    </div>
    <a class="calc-sticky" href="#" data-jump aria-hidden="true" tabindex="-1"><span>${C2('save')}</span><b data-mini>–</b><em data-mini-p></em></a>
  </form>`;
  if (g.tool === 'oil') return h`<form class="calc" data-calc="oil" data-wa="${wa.NUMBER}" data-up="${C2('saveUp')}" data-down="${C2('saveDown')}" data-msg="${msgBase}" onsubmit="return false">
    <div class="calc-in">
      <fieldset><legend>${C2('fleet')}</legend>${field('n', C2('oUnits'), 20)}${field('hrs', C2('oHours'), 3000)}${field('cap', C2('oCap'), 40)}${field('price', C2('oPrice'), 60000)}${field('svc', C2('oSvc'), 750000)}</fieldset>
      <div class="calc-ab">
        <fieldset><legend><i class="sw sw-a"></i>${C2('now')}</legend>${field('i1', C2('oNow'), 250)}</fieldset>
        <fieldset><legend><i class="sw sw-b"></i>${C2('new')}</legend>${field('i2', C2('oNew'), 500)}</fieldset>
      </div>
      <p class="small muted" style="margin:0">${C2('oNote')}</p>
    </div>
    <div class="calc-out" aria-live="polite">
      <div class="co-pair">${out('c1', C2('chg') + ' · ' + C2('now'), 'a')}${out('c2', C2('chg') + ' · ' + C2('new'), 'b')}</div>
      <div class="co-pair">${out('l1', C2('ltr') + ' · ' + C2('now'), 'a')}${out('l2', C2('ltr') + ' · ' + C2('new'), 'b')}</div>
      <div class="co-bars" aria-hidden="true"><span><i class="ba" data-bar="a"></i><em>${C2('cost')} · ${C2('now')}</em><b data-o="y1">–</b></span><span><i class="bb" data-bar="b"></i><em>${C2('cost')} · ${C2('new')}</em><b data-o="y2">–</b></span></div>
      <div class="co-big"><span>${C2('save')}</span><b data-o="sv">–</b><em data-o="svp"></em></div>
      <p class="small">${C2('est')}</p>
      <a class="btn btn-wa" href="#" data-send target="_blank" rel="noopener">${C.icon('chat')}<span>${C2('send')}</span></a>
    </div>
    <a class="calc-sticky" href="#" data-jump aria-hidden="true" tabindex="-1"><span>${C2('save')}</span><b data-mini>–</b><em data-mini-p></em></a>
  </form>`;
  const sv = g.services.map((x) => services.find((y) => y.slug === x));
  return h`<form class="calc calc-req" data-req data-wa="${wa.NUMBER}" data-head="${C2('msgHead')}" data-l-site="${C2('rSite')}" data-l-units="${C2('rUnits')}" data-l-company="${C2('rCompany')}" data-page="${ctx.abs(`services/${g.slug}/`)}" onsubmit="return false">
    <div class="calc-in">
      <fieldset><legend>${C2('rNeed')}</legend><div class="req-opts">${sv.map((x) => h`<label class="req-opt"><input type="checkbox" value="${L(x.name)}"${x.slug === 'field-support' ? raw(' checked') : ''}><span class="ch-ic sm">${C.icon(svcIcon[x.slug])}</span><span><strong>${L(x.name)}</strong><small>${L(SHOW[x.slug].h)}</small></span></label>`)}</div></fieldset>
      <div class="calc-ab">
        <label class="cf cf-sel"><span>${C2('rSite')}</span><select data-r="site">${branches.map((b) => h`<option>${b.city}</option>`)}<option>${C2('rOther')}</option></select></label>
        <label class="cf"><span>${C2('rUnits')}</span><input type="number" min="0" inputmode="numeric" data-r="units" placeholder="10"></label>
      </div>
      <label class="cf"><span>${C2('rCompany')} <small class="muted">(${t('common.optional')})</small></span><input data-r="company" autocomplete="organization"></label>
      <label class="cf"><span>${C2('rNotes')} <small class="muted">(${t('common.optional')})</small></span><textarea data-r="notes" rows="3" placeholder="${C2('rNotesPh')}"></textarea></label>
    </div>
    <div class="calc-out">
      <p class="k" style="color:#B4B7BC">${C2('rPreview')}</p>
      <div class="req-bubble"><pre data-preview></pre></div>
      <p class="f-err" data-err hidden>${C2('rPick')}</p>
      <a class="btn btn-wa" href="#" data-send target="_blank" rel="noopener">${C.icon('chat')}<span>${C2('rOpen')}</span></a>
      <p class="small">${s('common.waNote')}</p>
    </div>
  </form>`;
}

function serviceGroup(g, n) {
  const path = `services/${g.slug}/`;
  const sv = g.services.map((x) => services.find((y) => y.slug === x));
  const msg = wa.msg.service(L(g.name), path);
  const msgBase = encodeURIComponent([t('msg.hello'), g.tool === 'oil' ? C2('msgOil') : C2('msgTire'), ''].join('\n'));
  const body = h`${C.pageHead({ crumbs: [{ label: s('nav.services'), href: 'services/' }, { label: L(g.short), href: path }], h1: L(g.name), lead: L(g.lead), photo: sv[0].photo, actions: h`${C.btn(g.tool === 'request' ? s('svc.reqBtn') : s('svc.toolBtn'), '#tool', 'red', 'arrow')}${C.waBtn(s('common.waTech'), msg, 'line')}` })}
<section class="sec light2"><div class="wrap">
  ${C.sectionHead(s('svc.inGroup'), null, null, String(sv.length).padStart(2, '0'))}
  <div class="ind-tabs" role="tablist" aria-label="${s('svc.inGroup')}" data-ind-tabs>${sv.map((x, k) => h`<a class="ind-tab" role="tab" id="tab-${x.slug}" href="#${x.slug}" aria-controls="${x.slug}" aria-selected="${k ? 'false' : 'true'}">${C.icon(svcIcon[x.slug] || 'wrench')}<span>${L(x.name)}</span></a>`)}</div>
  <div class="ind-panels">${sv.map(svcPanel)}</div>
</div></section>
${FIELD_BY_GROUP[g.slug] ? h`<section class="sec" aria-labelledby="fr-h" id="field"><div class="wrap">
  ${C.sectionHead(s('fr.h'), s('fr.lead'), null, s('fr.idx'), 'fr-h')}
  ${require('../lib/field').fieldReports({ only: FIELD_BY_GROUP[g.slug] })}
</div></section>` : ''}
<section class="sec dark grain" id="tool"><div class="wrap">
  <div class="tool-head"><p class="idx rv">${s('svc.toolIdx')}</p><h2 class="h-l rv" style="margin:18px 0 14px">${L(g.toolH)}</h2><p class="lede rv" style="max-width:60ch">${L(g.toolLead)}</p></div>
  ${tool(g, msgBase)}
</div></section>`;
  return { path, html: page({ title: L(g.name), description: L(g.lead), path, section: 'services', body, ctaMsg: msg }) };
}

// Old per-service addresses forward to the service's tab on its group page.
function serviceStub(x) {
  const path = `services/${x.slug}/`;
  const to = SG.href(x.slug);
  return { path, stub: true, html: `<!doctype html><html lang="${ctx.LANGS[ctx.lang].html}"><head><meta charset="utf-8"><title>${L(x.name)} | CPH</title><meta name="robots" content="noindex"><link rel="canonical" href="${ctx.abs(`services/${SG.groupOf(x.slug).slug}/`)}"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)})</script></head><body><p><a href="${to}">${L(x.name)}</a></p></body></html>` };
}

// ---------------- Contact ----------------
function contact() {
  const K = PG.contact;
  const path = 'contact/';
  const dir = (b) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(['PT Catur Putraharmonis', ...b.address].join(', '))}`;
  const body = h`${C.pageHead({ crumbs: [{ label: s('nav.contact'), href: path }], h1: L(K.h1), lead: L(K.lead), photo: 'makassar-branch-frontage' })}
<section class="sec"><div class="wrap contact">
  <div style="display:grid;gap:40px;align-content:start">
    <div class="wa-card grain rv">
      <p class="idx">WhatsApp</p>
      <p class="wa-num"><a href="${wa.msg.general(path)}" target="_blank" rel="noopener" data-wa>${wa.display}</a></p>
      <p style="margin:0;color:#B4B7BC">${s('contact.waLead')}</p>
      <p class="actions">${C.waBtn(s('common.waDiscuss'), wa.msg.general(path), 'red')}</p>
      <p class="small" style="margin:0;color:var(--mid)">${s('common.waNote')}</p>
      <p style="margin:12px 0 0;border-top:1px solid var(--line-d);padding-top:16px"><span class="small" style="color:var(--mid)">${L(K.emailH)}</span><br><a href="mailto:${company.email.value}">${company.email.value}</a></p>
    </div>
    <form class="form rv" data-msg-builder novalidate data-wa="${wa.NUMBER}" data-hello="${t('msg.hello')}" data-l-company="${L(K.fCompany)}" data-l-name="${L(K.fName)}" data-l-site="${L(K.fSite)}">
      <h2 class="h-m">${L(K.builderH)}</h2><p class="muted" style="margin:0">${L(K.builderLead)}</p>
      <div class="f"><label for="m-need">${L(K.fNeed)} <small class="muted">(${t('common.required')})</small></label><textarea id="m-need" name="need" rows="4" placeholder="${L(K.fNeedPh)}" required aria-describedby="m-need-e"></textarea><p class="f-err" id="m-need-e" hidden>${L(K.fErr)}</p></div>
      <div class="f"><label for="m-co">${L(K.fCompany)} <small class="muted">(${t('common.optional')})</small></label><input id="m-co" name="company" autocomplete="organization"></div>
      <div class="f"><label for="m-name">${L(K.fName)} <small class="muted">(${t('common.optional')})</small></label><input id="m-name" name="name" autocomplete="name"></div>
      <div class="f"><label for="m-site">${L(K.fSite)} <small class="muted">(${t('common.optional')})</small></label><input id="m-site" name="site"></div>
      <p><button class="btn btn-wa" type="submit">${C.icon('chat')}<span>${L(K.fSend)}</span></button></p>
    </form>
  </div>
  <aside>
    <h2 class="h-m rv" style="margin-bottom:20px">${L(K.branchesH)}</h2>
    <ul class="addr">${branches.map((b) => h`<li class="rv"><strong>${b.city}</strong><span class="muted">${L(b.role)}</span><span>${b.address.map((l) => l.replace(b.province.en, L(b.province))).join(', ')}</span><a class="link" href="${dir(b)}" target="_blank" rel="noopener">${s('about.directions')}${C.icon('ext')}</a></li>`)}</ul>
    <figure class="rv-img" style="margin-top:32px">${C.img('morowali-office-exterior', L({ en: 'CPH Morowali office', id: 'Kantor CPH Morowali', zh: 'CPH 莫罗瓦利办公室' }))}</figure>
  </aside>
</div></section>`;
  return { path, html: page({ title: L(K.title), description: L(K.lead), path, section: 'contact', body, noCta: true }) };
}

module.exports = () => [industriesHub(), ...IG.GROUPS.map(industryGroup), ...industries.map(industryStub), servicesHub(), ...GROUPS.map(serviceGroup), ...services.map(serviceStub), contact()];

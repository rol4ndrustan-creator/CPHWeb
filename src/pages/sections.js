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
  const msg = wa.msg.industry(L(i.name), 'industries/');
  return h`<div class="ind-panel svc-show" id="${i.slug}" role="tabpanel" aria-labelledby="tab-${i.slug}" data-ind-panel${n ? '' : raw(' data-first')}>
  <div class="svc-show-copy">
    <p class="idx">${String(n + 1).padStart(2, '0')} · ${L(i.name)}</p>
    <h2 class="h-l" style="margin:18px 0 28px">${L(i.h1)}</h2>
    <div class="svc-prob"><p class="k">${s('svc.probH')}</p><p>${L(i.environment)}</p></div>
    <ul class="ch-mini">${i.challenges.map((c) => h`<li><span class="ch-ic sm">${C.icon(chIcon(c.en))}</span><span>${L(c)}</span></li>`)}</ul>
    <p class="k" style="margin:24px 0 10px">${s('ind.eqH')}</p>
    <ul class="eq-chips">${L(i.equipment).map((e) => h`<li>${C.icon(IND_ICON[i.slug] || 'truck')}<span>${e}</span></li>`)}</ul>
  </div>
  <div class="mock-stage pkg-stage">
    <div class="mock pkg">
      <div class="mk-head" data-a style="--i:0"><div><p class="mk-t">${s('ind.pkgH', { name: L(i.name) })}</p><p class="mk-s">${L(i.equipment).slice(0, 3).join(' · ')}</p></div></div>
      <p class="mk-l" data-a style="--i:1">${s('ind.prodH')}</p>
      <ul class="pkg-prods">${pick.map((p, k) => h`<li data-a style="--i:${k + 2}"><a href="${u(`products/${p.category}/${p.slug}/`)}"><span class="pkg-img">${C.img(p.image.src, '')}</span><span class="pkg-b">${C.brandName ? C.brandName(p.brand) : p.brand}</span><strong>${p.model}</strong></a></li>`)}</ul>
      <p class="pkg-all" data-a style="--i:6"><a class="link" href="${`${u('products/')}?industry=${i.slug}`}">${s('ind.seeAll', { n: items.length })}${C.icon('arrow')}</a></p>
      <p class="mk-l" data-a style="--i:7">${s('ind.svcPkg')}</p>
      <ul class="pkg-svc">${svc.map((x, k) => h`<li data-a style="--i:${k + 8}"><a href="${u(`services/${x.slug}/`)}"><span class="ch-ic sm">${C.icon(svcIcon[x.slug] || 'wrench')}</span><span><strong>${L(x.name)}</strong><small>${L(SHOW[x.slug] ? SHOW[x.slug].h : x.summary)}</small></span>${C.icon('arrow')}</a></li>`)}</ul>
      <div class="pkg-foot" data-a style="--i:12">
        <div><p class="mk-l">${s('ind.servedFrom')}</p><p class="pkg-br">${br.map((b) => h`<span>${C.icon('pin')}${b.city}</span>`)}</p></div>
        ${C.waBtn(s('ind.discuss'), msg, 'red')}
      </div>
    </div>
  </div>
</div>`;
}

function industriesHub() {
  const path = 'industries/';
  const B = SITE.ind.ben;
  const cities = branches.map((b) => b.city).join(', ');
  const stats = [[nf(new Date().getFullYear() - company.origin.year), 'ind.stYears'], [nf(products.length), 'ind.stTotal'], [nf(branches.length), 'ind.stLoc'], [nf(industries.length), 'ind.stInd']];
  const body = h`${C.pageHead({ crumbs: [{ label: s('nav.industries'), href: path }], h1: s('home.industriesH'), lead: s('home.industriesLead'), photo: 'kendari-tire-yard', actions: C.waBtn(s('common.waTech'), wa.msg.general(path), 'red') })}
<section class="sec light2"><div class="wrap">
  ${C.sectionHead(s('ind.pickH'), null, null, s('ind.pickIdx'))}
  <div class="ind-tabs" role="tablist" aria-label="${s('ind.pickIdx')}" data-ind-tabs>${industries.map((i, n) => h`<a class="ind-tab" role="tab" id="tab-${i.slug}" href="#${i.slug}" aria-controls="${i.slug}" aria-selected="${n ? 'false' : 'true'}">${C.icon(IND_ICON[i.slug] || 'truck')}<span>${L(i.name)}</span></a>`)}</div>
  <div class="ind-panels">${industries.map(indPanel)}</div>
</div></section>
<section class="sec"><div class="wrap">
  ${C.sectionHead(s('ind.benH'), null, null, s('ind.sameH'))}
  <ul class="stat-row four">${stats.map(([n, k]) => h`<li class="rv"><b data-countup>${n}</b><span>${s(k)}</span></li>`)}</ul>
  <ul class="ben-cards">${['stock', 'oem', 'data', 'oil'].map((k, n) => h`<li class="rv rv-d${n % 3 + 1}"><span class="ch-ic">${C.icon(B[k].icon)}</span><h3>${L(B[k].t)}</h3><p>${L(B[k].d).replace('{cities}', cities)}</p></li>`)}</ul>
  <div class="sim-wrap">
    <div class="sim-head"><p class="idx rv">${s('ind.simIdx')}</p><h2 class="h-m rv" style="margin:14px 0 0">${s('ind.simH')}</h2></div>
    <div class="sims">${sim(15, 40, 'ind.simTire', 'ind.simTireR')}${sim(50, 100, 'ind.simOil', 'ind.simOilR', 'ind.simOilNote')}</div>
    <p class="small muted rv">${s('ind.simNote')}</p>
  </div>
</div></section>
<section class="sec light2"><div class="wrap">
  ${C.sectionHead(s('ind.flowH'), null, null, s('ind.flowIdx'))}
  <ol class="flow flow-4" data-flow>${SITE.ind.flow.map((f, k) => h`<li class="rv rv-d${k % 3 + 1}"><span class="flow-ic">${C.icon(f.icon)}</span><span class="flow-n">${String(k + 1).padStart(2, '0')}</span><h3>${L(f.t)}</h3><p>${L(f.d)}</p></li>`)}</ol>
</div></section>`;
  return { path, html: page({ title: s('nav.industries'), description: s('home.industriesLead'), path, section: 'industries', body }) };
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
  const to = `${u('industries/')}#${i.slug}`;
  return { path, stub: true, html: `<!doctype html><html lang="${ctx.LANGS[ctx.lang].html}"><head><meta charset="utf-8"><title>${L(i.name)} | CPH</title><meta name="robots" content="noindex"><link rel="canonical" href="${ctx.abs('industries/')}"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)})</script></head><body><p><a href="${to}">${L(i.name)}</a></p></body></html>` };
}

// ---------------- Technical services ----------------
function servicesHub() {
  const path = 'services/';
  const S = PG.solutions;
  const body = h`${C.pageHead({ crumbs: [{ label: s('nav.services'), href: path }], h1: s('svc.h1'), lead: s('svc.lead'), photo: 'kendari-drum-hall', actions: C.waBtn(s('common.waTech'), wa.msg.general(path), 'red') })}
<section class="sec"><div class="wrap">
  <div class="svc-grid">${services.map((x, n) => h`<a class="svc-card rv" href="${u(`services/${x.slug}/`)}"><span class="n">${pad(n + 1)}</span><h2>${L(x.name)}</h2><p>${L(x.summary)}</p><span class="link">${s('common.learnMore')}${C.icon('arrow')}</span></a>`)}</div>
</div></section>
<section class="sec graphite grain"><div class="wrap two">
  <div><p class="idx rv">${s('svc.howH')}</p><h2 class="h-l rv" style="margin:20px 0 24px">${L(S.workflowH)}</h2><p class="lede rv">${L(S.scope)}</p></div>
  <ol class="steps">${L(S.workflow).map((w) => h`<li class="rv">${w}</li>`)}</ol>
</div></section>`;
  return { path, html: page({ title: s('nav.services'), description: s('svc.lead'), path, section: 'services', body }) };
}

function service(x, n) {
  const S = PG.solutions;
  const path = `services/${x.slug}/`;
  const msg = wa.msg.service(L(x.name), path);
  const rel = industries.filter((i) => i.services.includes(x.slug));
  const next = services[(n + 1) % services.length];
  const formula = x.slug === 'cost-analysis' ? h`<section class="sec light2"><div class="wrap two">
    <div><p class="idx rv">${s('svc.formulaIdx')}</p><h2 class="h-l rv" style="margin:20px 0 24px">${s('svc.formulaH')}</h2><p class="lede rv">${s('svc.formulaLead')}</p></div>
    <div class="formula rv">
      <p style="margin:0"><b>${s('svc.fTire')}</b></p>
      <p style="margin:0">= (${s('svc.fPrice')} + ${s('svc.fService')}) ÷ ${s('svc.fKm')}</p>
      <p style="margin:16px 0 0"><b>${s('svc.fLube')}</b></p>
      <p style="margin:0">= (${s('svc.fOil')} + ${s('svc.fFilter')} + ${s('svc.fLabour')} + ${s('svc.fDown')}) ÷ ${s('svc.fHours')}</p>
    </div>
  </div></section>` : '';
  const ph = C.stock(`svc-${x.slug}`);
  const body = h`${C.pageHead({ crumbs: [{ label: s('nav.services'), href: 'services/' }, { label: L(x.name), href: path }], h1: L(x.name), lead: L(x.summary), photo: ph ? ph.src : x.photo, photoCredit: ph, actions: C.waBtn(s('common.waTech'), msg, 'red') })}
${SHOW[x.slug] ? h`<section class="sec light2 svc-show-sec"><div class="wrap svc-show" data-show>
  <div class="svc-show-copy">
    <p class="idx rv">${s('svc.whatIdx')}</p>
    <h2 class="h-l rv" style="margin:18px 0 28px">${L(SHOW[x.slug].h)}</h2>
    <div class="svc-prob rv"><p class="k">${s('svc.probH')}</p><p>${L(SHOW[x.slug].p)}</p></div>
    <p class="k rv" style="margin:28px 0 12px">${s('svc.getH')}</p>
    <ol class="svc-pts">${SHOW[x.slug].pts.map((pt, k) => h`<li class="rv rv-d${k + 1}" data-pt="${k + 1}" tabindex="0"><span class="pt-n">${k + 1}</span><span>${L(pt)}</span></li>`)}</ol>
  </div>
  <figure class="mock-stage" role="img" aria-label="${s('svc.sample')}: ${L(SHOW[x.slug].h)}">
    <div aria-hidden="true">${raw(mocks(x.slug))}</div>
    <figcaption>${s('svc.sampleNote')}</figcaption>
  </figure>
</div></section>` : ''}
<section class="sec"><div class="wrap">
  <p class="idx rv">${s('svc.flowIdx')}</p>
  <ol class="flow flow-3" data-flow style="margin-top:28px">
    ${[['clipboard', S.inputsH, x.inputs], [svcIcon[x.slug] || 'wrench', S.expectH, x.expect], ['doc', S.outputsH, x.outputs]].map(([ic, head, items], k) => h`<li class="rv rv-d${k + 1}">
      <span class="flow-ic">${C.icon(ic)}</span><span class="flow-n">${String(k + 1).padStart(2, '0')}</span>
      <h2 class="h-s">${L(head)}</h2>
      <ul class="flow-list">${L(items).map((y) => h`<li>${C.icon('check')}<span>${y}</span></li>`)}</ul>
    </li>`)}
  </ol>
</div></section>
${formula}
<section class="sec dark"><div class="wrap two">
  <div><p class="idx rv">${L(S.limitsH)}</p><p class="ind-big rv" style="margin-top:24px">${L(x.limits)}</p><p class="muted rv">${L(S.scope)}</p></div>
  <div>
    ${rel.length ? h`<h2 class="h-s" style="margin-bottom:16px">${s('svc.forInd')}</h2><ul class="chips chips-d" style="margin-bottom:32px">${rel.map((i) => h`<li><a href="${u('industries/')}#${i.slug}">${L(i.name)}</a></li>`)}</ul>` : ''}
    ${C.waBtn(s('common.waTech'), msg, 'red')}
    <p class="small muted" style="margin-top:14px">${s('common.waNote')}</p>
  </div>
</div></section>
<section class="sec-tight"><div class="wrap"><a class="next-link" href="${u(`services/${next.slug}/`)}"><span class="idx">${s('ind.next')}</span><strong>${L(next.name)}</strong>${C.icon('arrow')}</a></div></section>`;
  return { path, html: page({ title: L(x.name), description: L(x.summary), path, section: 'services', body, ctaMsg: msg }) };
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
    <ul class="addr">${branches.map((b) => h`<li class="rv"><strong>${b.city}</strong><span class="muted">${L(b.role)}</span><span>${b.address.join(', ')}</span><a class="link" href="${dir(b)}" target="_blank" rel="noopener">${s('about.directions')}${C.icon('ext')}</a></li>`)}</ul>
    <figure class="rv-img" style="margin-top:32px">${C.img('morowali-office-exterior', 'CPH Morowali office')}</figure>
  </aside>
</div></section>`;
  return { path, html: page({ title: L(K.title), description: L(K.lead), path, section: 'contact', body, noCta: true }) };
}

module.exports = () => [industriesHub(), ...industries.map(industryStub), servicesHub(), ...services.map(service), contact()];

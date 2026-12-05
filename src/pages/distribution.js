const { h } = require('../lib/html');
const ctx = require('../lib/ctx');
const { page } = require('../lib/layout');
const C = require('../lib/components');
const branches = require('../data/branches');
const { networkDiagram, breadcrumbLd } = require('./shared');

const brNav = (current) => C.subnav('Locations', [{ key: 'all', label: 'Network', href: 'distribution/' }, ...branches.map((b) => ({ key: b.slug, label: b.city, href: `distribution/${b.slug}/` }))], current);
const area = (b) => (b.area.value ? `${b.area.value.toLocaleString('en-US')} m²` : 'Not stated');
const mapsLink = (b) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.address.join(', '))}`;

function overview() {
  const body = h`
${C.pageHead({ crumbs: [{ label: 'Distribution', href: 'distribution/' }], h1: 'CPH distribution network', intro: 'Based in Makassar, CPH runs warehouses in Kendari, Palu, Morowali and Jakarta. Contact our team to confirm which location fulfils your order and the estimated delivery to your site.' })}
${brNav('all')}
<section class="section">
  <div class="wrap network-page">
    ${networkDiagram(branches)}
    <table class="branch-table">
      <thead><tr><th scope="col">Location</th><th scope="col">Address</th><th scope="col">Stated warehouse area</th></tr></thead>
      <tbody>${branches.map((b) => h`<tr>
        <th scope="row"><a href="${ctx.url(`distribution/${b.slug}/`)}">${b.city}</a><span>${b.role}</span></th>
        <td class="mono">${b.address.map((l) => h`${l}<br>`)}</td>
        <td class="mono">${area(b)} ${b.area.status !== 'confirmed' ? C.review(b.area.note) : ''}</td>
      </tr>`)}</tbody>
    </table>
    ${C.reviewBlock(branches.contactNote + ' The 50,000+ m² total in the profile is not shown until confirmed.')}
  </div>
</section>
<section class="section section-ink" aria-label="Warehouse photographs">
  <div class="wrap photo-wall">
    ${branches.flatMap((b) => b.photos.slice(0, 2).map((p) => h`<figure class="photo">${C.img(p.src, p.alt)}<figcaption><span class="mono">${b.city}</span></figcaption></figure>`))}
  </div>
</section>
${C.rfqBand()}
`;
  return { path: 'distribution/', html: page({ title: 'Distribution network: Makassar, Kendari, Palu, Morowali, Jakarta', description: 'CPH warehouses in Makassar (head office), Kendari, Palu, Morowali and Jakarta. Addresses and warehouse areas.', path: 'distribution/', section: 'distribution', body }) };
}

function branch(b) {
  const crumbsArr = [{ label: 'Distribution', href: 'distribution/' }, { label: b.city, href: `distribution/${b.slug}/` }];
  const [lead, ...rest] = b.photos;
  const body = h`
<header class="page-head branch-head has-photo">
  <div class="wrap page-head-grid">
    <div class="page-head-text">
      ${C.crumbs(crumbsArr)}
      <h1>${b.city}</h1>
      <p class="branch-role">${b.role}, ${b.province}</p>
      <p class="lede">${b.summary}</p>
      <dl class="branch-facts">
        <div><dt>Address</dt><dd class="mono">${b.address.map((l) => h`${l}<br>`)}</dd></div>
        <div><dt>Stated warehouse area</dt><dd class="mono">${area(b)} ${b.area.status !== 'confirmed' || b.area.note ? C.review(b.area.note) : ''}</dd></div>
        <div><dt>Phone and hours</dt><dd>${C.review(branches.contactNote)}<a href="mailto:support@catur-putraharmonis.com">support@catur-putraharmonis.com</a></dd></div>
      </dl>
      <div class="actions">
        ${C.btn(`Enquire via ${b.city}`, ctx.url(`request-a-quote/?branch=${b.slug}`))}
        <a class="btn btn-secondary" href="${mapsLink(b)}" rel="noopener" target="_blank"><span>Open in Maps</span>${C.icon('pin')}</a>
      </div>
      ${C.review('Map search uses the address text; a confirmed map pin has not been supplied.')}
    </div>
    ${C.figure(lead, { cls: 'page-head-photo', eager: true })}
  </div>
</header>
${brNav(b.slug)}
${rest.length ? h`<section class="section" aria-label="${b.city} photographs">
  <div class="wrap photo-row photo-row-${rest.length}">${rest.map((p) => C.figure(p))}</div>
</section>` : ''}
<section class="section section-stone">
  <div class="wrap split">
    <div class="section-head"><h2>Delivery from ${b.city}</h2></div>
    <p class="limits">Delivery times depend on the product, quantity and site. Our team confirms the fulfilling location and an estimated delivery date in each quotation. We do not publish guaranteed lead times.</p>
  </div>
</section>
${C.rfqBand({ query: `branch=${b.slug}` })}
`;
  return { path: `distribution/${b.slug}/`, html: page({ title: `${b.city} ${b.role.toLowerCase()}`, description: `CPH ${b.city}: ${b.address.join(', ')}. ${b.summary}`, path: `distribution/${b.slug}/`, section: 'distribution', body, jsonld: [breadcrumbLd(crumbsArr)] }) };
}

module.exports = () => [overview(), ...branches.map(branch)];

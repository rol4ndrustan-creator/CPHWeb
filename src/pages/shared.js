// Pieces shared by several page generators.
const { h, raw } = require('../lib/html');
const ctx = require('../lib/ctx');

// Network diagram: branch positions plotted from city latitude/longitude
// (equirectangular). No coastline is drawn, so nothing is approximated.
function networkDiagram(branches, current) {
  const W = 520; const H = 250; const pad = 36;
  const lngMin = 105.8; const lngMax = 123.4; const latMin = -6.8; const latMax = -0.2;
  const sx = (W - pad * 2) / (lngMax - lngMin);
  const sy = (H - pad * 2) / (latMax - latMin);
  const s = Math.min(sx, sy);
  const x = (lng) => pad + (lng - lngMin) * s;
  const y = (lat) => pad + (latMax - lat) * s;
  const hub = branches.find((b) => b.slug === 'makassar');
  const labelPos = { makassar: [10, 16], kendari: [10, 4], palu: [10, 4], morowali: [10, 4], jakarta: [-6, -14] };
  const anchor = { jakarta: 'start' };
  return h`<figure class="network">
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="net-title net-desc">
    <title id="net-title">CPH locations</title>
    <desc id="net-desc">Relative positions of Makassar, Kendari, Palu, Morowali and Jakarta, plotted by latitude and longitude.</desc>
    <g class="net-grid">
      ${[106, 110, 114, 118, 122].map((l) => raw(`<line x1="${x(l)}" y1="${pad - 12}" x2="${x(l)}" y2="${H - pad + 12}"/><text x="${x(l) + 3}" y="${H - pad + 22}">${l}°E</text>`))}
      ${[-1, -3, -5].map((l) => raw(`<line x1="${pad - 12}" y1="${y(l)}" x2="${W - pad + 12}" y2="${y(l)}"/><text x="${pad - 10}" y="${y(l) - 4}">${Math.abs(l)}°S</text>`))}
    </g>
    <g class="net-links">
      ${branches.filter((b) => b !== hub).map((b) => raw(`<line x1="${x(hub.lng)}" y1="${y(hub.lat)}" x2="${x(b.lng)}" y2="${y(b.lat)}"/>`))}
    </g>
    ${branches.map((b) => {
      const [dx, dy] = labelPos[b.slug] || [10, 4];
      const cls = `net-node${b.slug === 'makassar' ? ' is-hub' : ''}${b.slug === current ? ' is-current' : ''}`;
      return raw(`<a href="${ctx.url(`distribution/${b.slug}/`)}" class="${cls}"><circle cx="${x(b.lng)}" cy="${y(b.lat)}" r="${b.slug === 'makassar' ? 7 : 5}"/><text x="${x(b.lng) + dx}" y="${y(b.lat) + dy}" text-anchor="${anchor[b.slug] || 'start'}">${b.city}</text></a>`);
    })}
  </svg>
  <figcaption>Positions plotted from coordinates. Lines show supply from the Makassar head office, not delivery routes or times.</figcaption>
</figure>`;
}

const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [{ label: 'Home', href: '' }, ...items].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: ctx.abs(c.href) })),
});

module.exports = { networkDiagram, breadcrumbLd };

// Views shared by the homepage and the machine pages: the labelled photo and the supply rows.
const { h, raw } = require('./html');
const ctx = require('./ctx');
const { L, s } = require('./i18n');
const C = require('./components');
const M = require('./machines');

const pointsOf = (m, sys) => m.points.find((p) => p.system === sys);
const nameOf = (p) => { const x = p.product && M.product(p.product); return x ? C.fullName(x) : p.label; };
const hrefOf = (p) => { const x = p.product && M.product(p.product); return x ? C.productUrl(x) : ctx.url(p.href); };
// Label text for a system on the photo: the first tire match, or the first product for that point.
// On a reference picture the size belongs to the chosen model, so the label names that model.
function labelFor(m, model, sys, ref) {
  if (sys !== 'tire') { const p = pointsOf(m, sys); return p ? { cap: L(p.point), text: nameOf(p), href: hrefOf(p), p: p.product && M.product(p.product) } : null; }
  if (!model || !model.sizes.length) return null;
  const all = M.tiresFor([...model.sizes, ...(model.alt || [])]); const hit = all.find((x) => x.products.length);
  const cap = (z) => (ref ? `${model.name} · ${z}` : z);
  return hit ? { cap: cap(hit.size), text: C.fullName(hit.products[0]), href: C.productUrl(hit.products[0]), p: hit.products[0] } : { cap: cap(model.sizes[0]), text: s('mc.onRequest'), href: null };
}
// Real photo with leader lines. Labels sit in one row above and one below, in the order of their points, so lines never cross.
// thumbs: labels carry the product picture, and the lower row is numbered first (phones show that row only).
function photo(m, model, { eager = false, thumbs = false, sizes = '(max-width: 960px) 100vw, 60vw' } = {}) {
  const pic = M.picOf(m, model);
  if (!pic) return null;
  const name = typeof pic.name === 'string' ? pic.name : L(pic.name);
  const pts = Object.entries(M.labelsOf(pic.photo)).map(([sys, [x, y]]) => ({ sys, x, y, l: labelFor(m, model, sys, pic === m.pic) })).filter((p) => p.l).sort((a, b) => a.y - b.y);
  const k = Math.floor(pts.length / 2); const rows = [pts.slice(0, k), pts.slice(k)].map((r) => r.sort((a, b) => a.x - b.x));
  const place = (r, top) => r.map((p, i) => ({ ...p, sx: ((i + 0.5) / r.length) * 100, top }));
  const all = [...place(rows[0], true), ...place(rows[1], false)]; let n = 0; (thumbs ? [...all.filter((p) => !p.top), ...all.filter((p) => p.top)] : all).forEach((p) => { p.n = ++n; });
  const pic1 = (p) => (thumbs && p.l.p ? h`<span class="st-th">${C.productVisual(p.l.p)}</span>` : '');
  const lab = (p) => { const body = h`<small>${p.l.cap}</small><b>${p.l.text}</b>`; return p.l.href ? h`<a href="${p.l.href}"><i>${p.n}</i>${pic1(p)}<span>${body}</span></a>` : h`<span class="mp-l"><i>${p.n}</i><span>${body}</span></span>`; };
  const row = (list, cls) => h`<ul class="mp-row ${cls}">${list.map((p) => h`<li>${lab(p)}</li>`)}</ul>`;
  const [cx, cy, cw, ch, iw, ih] = M.DATA.crop[pic.photo]; const pct = (v) => `${(v * 100).toFixed(2)}%`;
  return h`<figure class="mp" style="--ar:${(cw / ch).toFixed(3)}">
  ${row(all.filter((p) => p.top), 'mp-top')}
  <div class="mp-pic">
    <span class="mp-crop" style="left:${pct(-cx / cw)};top:${pct(-cy / ch)};width:${pct(iw / cw)};height:${pct(ih / ch)}">${C.img(`vehicles/${pic.photo}`, name, { eager, sizes, w: 960, h: 600 })}</span>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${all.map((p) => raw(`<polyline vector-effect="non-scaling-stroke" points="${p.sx.toFixed(1)},${p.top ? 0 : 100} ${p.sx.toFixed(1)},${p.top ? 4 : 96} ${p.x},${p.y}"/>`))}</svg>
    ${all.map((p) => h`<i class="mp-dot${p.top ? ' is-top' : ''}" style="left:${p.x}%;top:${p.y}%" aria-hidden="true">${p.n}</i>`)}
  </div>
  ${row(all.filter((p) => !p.top), 'mp-bot')}
  <figcaption>${pic.drawn ? name : s('mc.photo', { n: name })}</figcaption>
</figure>`;
}
// The photo alone, cropped to the machine: homepage hero.
function plain(x) {
  const [cx, cy, cw, ch, iw, ih] = M.DATA.crop[x.photo]; const pct = (v) => `${(v * 100).toFixed(2)}%`;
  return h`<figure class="mp" style="--ar:${(cw / ch).toFixed(3)}"><div class="mp-pic"><span class="mp-crop" style="left:${pct(-cx / cw)};top:${pct(-cy / ch)};width:${pct(iw / cw)};height:${pct(ih / ch)}">${C.img(`vehicles/${x.photo}`, x.name, { eager: true, sizes: '(max-width: 960px) 100vw, 60vw', w: 960, h: 600 })}</span></div></figure>`;
}
// Machines without a photo show their products instead.
const tiles = (m) => h`<ul class="mp-tiles">${m.points.filter((p) => p.product).filter((p, i, a) => a.findIndex((q) => q.product === p.product) === i).slice(0, 6).map((p) => h`<li><a href="${hrefOf(p)}"><span>${C.productVisual(M.product(p.product))}</span><small>${L(p.point)}</small><b>${nameOf(p)}</b></a></li>`)}</ul>`;
module.exports = { photo, plain, tiles, nameOf, hrefOf, labelFor };

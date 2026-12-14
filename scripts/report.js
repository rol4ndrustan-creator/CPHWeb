// Writes docs/data-report.md: coverage, equipment researched, verification statistics,
// source register and data gaps, all computed from data/. Run: node scripts/report.js
const fs = require('fs'); const path = require('path');
const D = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', f), 'utf8'));
const P = D('products.json'); const E = D('equipment/models.json'); const M = D('equipment/manufacturers.json');
const C = D('compatibility.json'); const S = D('sources.json'); const brands = D('brands.json');
const live = P.filter((p) => p.publish === 'live');
const by = (arr, f) => arr.reduce((o, x) => { const k = f(x); o[k] = (o[k] || 0) + 1; return o; }, {});
const mName = (id) => (M.find((m) => m.id === id) || {}).name || id;
const L = [];
L.push('# CPH data report', '', `Generated ${new Date().toISOString().slice(0, 10)} from data/. Do not edit by hand: run \`node scripts/report.js\`.`, '');
L.push('## Product database', '', '| Category | Live records | With verified specs beyond catalog group | With real photograph | With manufacturer data sheet link |', '|---|---:|---:|---:|---:|');
['tires', 'lubricants', 'grease', 'batteries'].forEach((c) => {
  const x = live.filter((p) => p.category === c);
  L.push(`| ${c} | ${x.length} | ${x.filter((p) => p.specs.some((s) => s.source !== 'src-cph-catalog')).length} | ${x.filter((p) => p.image).length} | ${x.filter((p) => p.tds).length} |`);
});
L.push('', `Held from publication: ${P.filter((p) => p.publish === 'hold').map((p) => p.model).join(', ')} (Aeolus is not on the owner brand roster).`, '');
L.push('## Equipment researched', '', '| Manufacturer | Model | Category | Requirement | Value | Status | Sources |', '|---|---|---|---|---|---|---|');
E.forEach((e) => Object.entries(e.requirements).forEach(([k, r]) => L.push(`| ${mName(e.manufacturer)} | ${e.model} | ${e.category} | ${k} | ${r.size || r.spec || '—'} | ${r.status} | ${r.sources.join(', ')} |`)));
const req = E.flatMap((e) => Object.values(e.requirements));
L.push('', '### Requirement verification', '', ...Object.entries(by(req, (r) => r.status)).map(([k, v]) => `- ${k}: ${v}`), '');
L.push('## Compatibility mappings', '', ...Object.entries(by(C.mappings, (m) => m.status)).map(([k, v]) => `- ${k}: ${v}`), '',
  'No mapping is "verified" yet: a verified mapping needs both an OEM-documented equipment requirement and a confirmed CPH product in that exact size or specification. Pattern-by-size availability is not in the catalog extract.', '');
L.push('## Source register', '', '| ID | Title | Manufacturer | Type | Covers | Accessed | Status | Public |', '|---|---|---|---|---|---|---|---|');
S.forEach((s) => L.push(`| ${s.id} | ${s.url ? `[${s.title}](${s.url})` : s.title} | ${s.manufacturer} | ${s.type} | ${s.covers} | ${s.accessed} | ${s.status} | ${s.public ? 'yes' : 'no'} |`));
L.push('', '### Conflicts and notes kept for technical review', '', ...S.filter((s) => s.note).map((s) => `- ${s.id}: ${s.note}`), ...E.flatMap((e) => Object.entries(e.requirements).filter(([, r]) => r.note).map(([k, r]) => `- ${e.id} ${k}: ${r.note}`)), '');
L.push('## Data gaps', '', '### Equipment manufacturers with no researched model yet', '', M.filter((m) => !E.some((e) => e.manufacturer === m.id)).map((m) => m.name).join(', '), '');
L.push('### Equipment records missing OEM documentation', '', ...E.filter((e) => Object.values(e.requirements).some((r) => r.status !== 'verified-oem')).map((e) => `- ${mName(e.manufacturer)} ${e.model}: ${Object.entries(e.requirements).filter(([, r]) => r.status !== 'verified-oem').map(([k, r]) => `${k} (${r.status})`).join(', ')}`), '');
L.push('### Product data still needed from CPH or principals', '', '- Size range per tire pattern (catalog tables were images in the extract)', '- Load index, speed symbol, ply rating, tread depth per size', '- Indonesian product data sheets for Mobil Delvac Modern 15W-40 Super Defense and Delvac Legend 15W-40 Standard Defense', '- Viscosity grades and packs for the remaining Mobil series', '- Battery codes, voltage, Ah, CCA and dimensions for GS Astra and Incoe', '- Product photographs and tread pattern images (the catalog PDF on Google Drive is private to its owner)', '- Brands on the roster with no catalog records: ' + brands.filter((b) => b.inRoster && !live.some((p) => p.brand === b.slug)).map((b) => b.name).join(', '), '');
fs.writeFileSync(path.join(__dirname, '..', 'docs', 'data-report.md'), L.join('\n'));
console.log('docs/data-report.md written');

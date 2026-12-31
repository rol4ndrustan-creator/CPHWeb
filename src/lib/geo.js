// Build-time map of Sulawesi, Java and Eastern Indonesia from Natural Earth 1:50m
// (world-atlas, public domain). Equirectangular projection; no runtime dependency.
const topo = require('world-atlas/countries-50m.json');
const { feature } = require('topojson-client');

const VIEW = { lngMin: 104.6, lngMax: 131.2, latMax: 3.2, latMin: -9.4, w: 1000 };
VIEW.h = Math.round(VIEW.w * (VIEW.latMax - VIEW.latMin) / (VIEW.lngMax - VIEW.lngMin));
const X = (lng) => ((lng - VIEW.lngMin) / (VIEW.lngMax - VIEW.lngMin)) * VIEW.w;
const Y = (lat) => ((VIEW.latMax - lat) / (VIEW.latMax - VIEW.latMin)) * VIEW.h;

let cache = null;
function land() {
  if (cache) return cache;
  const fc = feature(topo, topo.objects.countries);
  const keep = ['Indonesia', 'Malaysia', 'Timor-Leste', 'Papua New Guinea', 'Philippines', 'Brunei'];
  const parts = [];
  for (const f of fc.features.filter((x) => keep.includes(x.properties.name))) {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    for (const poly of polys) {
      const ring = poly[0];
      const inView = ring.some(([lng, lat]) => lng > VIEW.lngMin - 1 && lng < VIEW.lngMax + 1 && lat < VIEW.latMax + 1 && lat > VIEW.latMin - 1);
      if (!inView || ring.length < 4) continue;
      let d = ''; let last = null;
      ring.forEach(([lng, lat], i) => {
        const p = [X(lng).toFixed(1), Y(lat).toFixed(1)];
        const k = p.join(',');
        if (k === last) return; last = k;
        d += (i ? 'L' : 'M') + k;
      });
      parts.push({ d: d + 'Z', home: f.properties.name === 'Indonesia' });
    }
  }
  cache = parts;
  return parts;
}
module.exports = { VIEW, X, Y, land };

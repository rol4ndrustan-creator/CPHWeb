// Coastlines around Indonesia for map.py -> land.json
const topo=require('world-atlas/countries-50m.json'),{feature}=require('topojson-client');const out=[];
for(const f of feature(topo,topo.objects.countries).features.filter(x=>['Indonesia','Malaysia','Timor-Leste','Papua New Guinea','Philippines','Brunei'].includes(x.properties.name)))
  for(const p of f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates)
    if(p[0].some(([a,b])=>a>103&&a<134&&b>-12&&b<6))out.push({home:f.properties.name==='Indonesia',r:p[0]});
require('fs').writeFileSync(__dirname+'/land.json',JSON.stringify(out));

// Rebuilds brasil.json: Brazil's border and its speed cameras, both from OpenStreetMap (ODbL).
// Usage: node update-brasil.js [border.json cameras.json]   (the arguments reuse earlier downloads)
const fs = require('fs');
const path = require('path');

const HEADERS = { 'User-Agent': 'painel-z900-teste/1.0' };
const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter'];
const QUERY = '[out:json][timeout:50];node[highway=speed_camera](-34,-74,5.4,-28.6);out body;';

async function border() {
  const r = await fetch('https://nominatim.openstreetmap.org/lookup?osm_ids=R59470&format=geojson&polygon_geojson=1&polygon_threshold=0.004', { headers: HEADERS });
  return (await r.json()).features[0].geometry;
}
async function cameras() {
  for (const url of OVERPASS) {
    try {
      const r = await fetch(url, { method: 'POST', headers: { ...HEADERS, 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'data=' + encodeURIComponent(QUERY), signal: AbortSignal.timeout(55000) });
      const data = JSON.parse(await r.text());
      if (data.elements.length > 5000) return data;
    } catch (e) { console.log(`${url}: ${e.message}`); }
  }
  throw new Error('no Overpass server answered');
}
function inside(ring, lon, lat) {
  let hit = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [x1, y1] = ring[i], [x2, y2] = ring[j];
    if ((y1 > lat) !== (y2 > lat) && lon < (x2 - x1) * (lat - y1) / (y2 - y1) + x1) hit = !hit;
  }
  return hit;
}

(async () => {
  const [a, b] = process.argv.slice(2).map(f => JSON.parse(fs.readFileSync(f, 'utf8')));
  const shape = a || await border(), found = b || await cameras();
  const rings = shape.coordinates.map(p => p[0]);
  const list = found.elements.filter(e => rings.some(r => inside(r, e.lon, e.lat))).map(e => {
    const limit = parseInt(e.tags.maxspeed, 10), facing = e.tags.direction;
    // [lat, lon, limit or 0, bearing or -1]
    return [+e.lat.toFixed(5), +e.lon.toFixed(5), limit >= 20 && limit <= 120 ? limit : 0, /^\d+(\.\d+)?$/.test(facing || '') ? Math.round(facing) % 360 : -1];
  });
  const out = { date: (found.osm3s.timestamp_osm_base || '').slice(0, 10), border: rings.map(r => r.map(p => p.map(v => +v.toFixed(3)))), cameras: list };
  fs.writeFileSync(path.join(__dirname, 'brasil.json'), JSON.stringify(out));
  console.log(`${list.length} cameras in Brazil of ${found.elements.length}, data from ${out.date}`);
})();

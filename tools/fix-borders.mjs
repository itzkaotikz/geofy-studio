// Grenzen nach internationaler Anerkennung korrigieren (Projektregel „international anerkannte Grenzen“).
// Natural Earth zeichnet standardmäßig die De-facto-Lage. Dieses Skript ordnet betroffene Gebiete
// dem international anerkannten Staat zu und verschmilzt sie entlang der gemeinsamen Grenze.
// Läuft ohne Zusatzpakete und darf mehrfach laufen (bereits korrigierte Gebiete werden übersprungen).
//
//   node tools/fix-borders.mjs data/world.json            (korrigiert die Datei direkt)
//   node tools/build-world.mjs <ne_50m.geojson> data/world.json && node tools/fix-borders.mjs data/world.json
import fs from 'fs';

const KORREKTUREN = [
  // Krim (inkl. Sewastopol): international als Teil der Ukraine anerkannt (UN-Resolution 68/262).
  { name: 'Krim', punkt: [34.1, 45.0], von: 'RUS', nach: 'UKR' },
];

const file = process.argv[2] || 'data/world.json';
const w = JSON.parse(fs.readFileSync(file, 'utf8'));
const R = 6371;

const polysOf = g => g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
const setPolys = (g, ps) => ps.length === 1 ? { type: 'Polygon', coordinates: ps[0] } : { type: 'MultiPolygon', coordinates: ps };
function inRing([x, y], ring) {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [x1, y1] = ring[i], [x2, y2] = ring[j];
    if ((y1 > y) !== (y2 > y) && x < (x2 - x1) * (y - y1) / (y2 - y1) + x1) c = !c;
  }
  return c;
}
// Fläche eines Rings auf der Kugel in km² (Näherung nach Chamberlain & Duquette, genau genug für die Anzeige)
function ringArea(r) {
  let s = 0; const rad = Math.PI / 180;
  for (let i = 0; i < r.length - 1; i++) { const [l1, p1] = r[i], [l2, p2] = r[i + 1]; s += (l2 - l1) * rad * (2 + Math.sin(p1 * rad) + Math.sin(p2 * rad)); }
  return Math.abs(s * R * R / 2);
}
const polyArea = p => ringArea(p[0]) - p.slice(1).reduce((a, r) => a + ringArea(r), 0);
const key = c => c[0] + ',' + c[1];

// Zwei Außenringe mit gemeinsamer Kante zu einem Ring verschmelzen. Gibt null zurück, wenn keine Kante passt.
function merge(A, B) {
  const a = A.slice(0, -1), bSet = new Set(B.map(key));
  const shared = a.map(c => bSet.has(key(c)));
  if (shared.filter(Boolean).length < 2) return null;
  // Zusammenhängenden gemeinsamen Abschnitt in A finden (zyklisch)
  let start = shared.findIndex((s, i) => s && !shared[(i - 1 + a.length) % a.length]);
  if (start < 0) return null;
  let end = start; while (shared[(end + 1) % a.length]) end = (end + 1) % a.length;
  if (shared.filter(Boolean).length !== ((end - start + a.length) % a.length) + 1) return null; // mehrere Abschnitte: lieber nicht anfassen
  const pS = a[start], pE = a[end];
  let b = B.slice(0, -1);
  let iS = b.findIndex(c => key(c) === key(pS));
  // In B muss der gemeinsame Abschnitt in Gegenrichtung laufen (gleiche Orientierung beider Ringe)
  if (key(b[(iS + 1) % b.length]) !== key(a[(start + 1) % a.length]) || start === end) { /* passt */ } else { b = b.reverse(); iS = b.findIndex(c => key(c) === key(pS)); }
  // Ab pS in B weiterlaufen, bis pE erreicht ist: das ist der nicht gemeinsame Teil von B
  const teil = []; let i = (iS + 1) % b.length;
  while (key(b[i]) !== key(pE)) { teil.push(b[i]); i = (i + 1) % b.length; if (teil.length > b.length) return null; }
  // Neuer Ring: A bis pS, dann B-Teil, dann ab pE weiter in A
  const out = [];
  for (let k = 0; k < a.length; k++) {
    const idx = (end + k) % a.length; // beginnt bei pE
    if (idx === start) { out.push(a[idx]); out.push(...teil); break; }
    out.push(a[idx]);
  }
  out.push(out[0]);
  return out;
}

function verschiebe(gVon, gNach, punkt) {
  const von = polysOf(gVon), nach = polysOf(gNach);
  const i = von.findIndex(p => inRing(punkt, p[0]));
  if (i < 0) return null;
  const teil = von[i]; const fl = polyArea(teil);
  const rest = von.filter((_, k) => k !== i);
  let neu = null, j = -1;
  for (let k = 0; k < nach.length && !neu; k++) { neu = merge(nach[k][0], teil[0]); if (neu) j = k; }
  const nachNeu = neu ? nach.map((p, k) => k === j ? [neu, ...p.slice(1), ...teil.slice(1)] : p) : [...nach, teil];
  return { von: setPolys(gVon, rest), nach: setPolys(gNach, nachNeu), flaeche: fl, verschmolzen: !!neu };
}

const byId = id => w.features.find(f => f.id === id);
for (const k of KORREKTUREN) {
  const A = byId(k.von), B = byId(k.nach);
  if (!A || !B) { console.log(k.name + ': Land nicht gefunden'); continue; }
  if (polysOf(B.geometry).some(p => inRing(k.punkt, p[0]))) { console.log(k.name + ': bereits korrigiert'); continue; }
  const hi = verschiebe(A.geometry, B.geometry, k.punkt);
  if (!hi) { console.log(k.name + ': Gebiet nicht gefunden'); continue; }
  A.geometry = hi.von; B.geometry = hi.nach;
  A.properties.area = Math.round(A.properties.area - hi.flaeche); B.properties.area = Math.round(B.properties.area + hi.flaeche);
  // Grobversion (für Übersichtskarten)
  let lo = '';
  if (A.properties.lo && B.properties.lo) {
    const l = verschiebe(A.properties.lo, B.properties.lo, k.punkt);
    if (l) { A.properties.lo = l.von; B.properties.lo = l.nach; lo = l.verschmolzen ? ', Grobversion verschmolzen' : ', Grobversion angehängt'; }
  }
  console.log(`${k.name}: ${k.von} → ${k.nach}, ${Math.round(hi.flaeche).toLocaleString('de-DE')} km², ${hi.verschmolzen ? 'an der Grenze verschmolzen' : 'als eigene Fläche angehängt'}${lo}`);
}
fs.writeFileSync(file, JSON.stringify(w));

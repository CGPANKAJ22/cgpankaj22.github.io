{
const $ = i => document.getElementById(i), cv = $('cv'), ctx = cv.getContext('2d');
const R = 6371, rad = Math.PI / 180, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = t => t * t * (3 - 2 * t);
const nf = n => Math.round(n).toLocaleString('en-IN');
const hav = (a, b, c, d) => { const s = Math.sin((c - a) * rad / 2), t = Math.sin((d - b) * rad / 2); return 2 * R * Math.asin(Math.min(1, Math.sqrt(s * s + Math.cos(a * rad) * Math.cos(c * rad) * t * t))); };
const S0 = 4096, mx = lon => (lon + 180) / 360 * S0, my = lat => (1 - Math.asinh(Math.tan(clamp(lat, -84, 84) * rad)) / Math.PI) / 2 * S0;
const invLat = y => Math.atan(Math.sinh(Math.PI * (1 - 2 * y / S0))) / rad;
const BOX = [mx(66.2), my(37.2), mx(98.2), my(5.3)];
const LOOK = {
  din: { sea: '#a5d2e8', land: '#f7f2e3', border: '#8d8674', state: '#c9c1aa', road: '#ffffff', edge: '#d8cda9', river: '#a5d2e8', text: '#2b2a25', halo: '#ffffff', route: '#d81f26', ahead: '#d81f2655' },
  hara: { sea: '#5fb2c8', land: '#cfe0ae', border: '#5f7743', state: '#a4bd7c', road: '#fdf8dd', edge: '#a9b880', river: '#5fb2c8', text: '#1e2c14', halo: '#f3f8e4', route: '#c2185b', ahead: '#c2185b55' },
  raat: { sea: '#0d1c2e', land: '#22344a', border: '#7f96ad', state: '#3f566f', road: '#4d6580', edge: '#22344a', river: '#0d1c2e', text: '#eef4fa', halo: '#14243a', route: '#ffcf0a', ahead: '#ffcf0a55' }
};
const STATE = { '01': 'Andaman', '02': 'Andhra Pradesh', '03': 'Assam', '05': 'Chandigarh', '07': 'Delhi', '09': 'Gujarat', '10': 'Haryana', '11': 'Himachal', '12': 'Jammu-Kashmir', '13': 'Kerala', '16': 'Maharashtra', '17': 'Manipur', '18': 'Meghalaya', '19': 'Karnataka', '20': 'Nagaland', '21': 'Odisha', '22': 'Puducherry', '23': 'Punjab', '24': 'Rajasthan', '25': 'Tamil Nadu', '26': 'Tripura', '28': 'West Bengal', '29': 'Sikkim', '30': 'Arunachal', '31': 'Mizoram', '33': 'Goa', '34': 'Bihar', '35': 'Madhya Pradesh', '36': 'Uttar Pradesh', '37': 'Chhattisgarh', '38': 'Jharkhand', '39': 'Uttarakhand', '40': 'Telangana', '41': 'Ladakh' };
const ALIAS = { 'new delhi': 'delhi', dilli: 'delhi', bombay: 'mumbai', bangalore: 'bengaluru', calcutta: 'kolkata', madras: 'chennai', banaras: 'varanasi', kashi: 'varanasi', allahabad: 'prayagraj', gurgaon: 'gurugram', cochin: 'kochi', mysore: 'mysuru', trivandrum: 'thiruvananthapuram', vizag: 'visakhapatnam', baroda: 'vadodara', poona: 'pune', simla: 'shimla', goa: 'panaji', darjeeling: 'darjiling', mangalore: 'mangaluru', pondicherry: 'puducherry', hubli: 'hubballi', dehradoon: 'dehradun', calicut: 'kozhikode', chirimiri: 'chirmiri', khadgawa: 'khadgawan', khadganva: 'khadgawan', khargawan: 'khadgawan', rameshwaram: 'rameswaram' };
// Dukaan ke aas-paas ki jagah jo bade shehron ki list ya OpenStreetMap me (is spelling se) nahi: [naam, lat, lon, aabaadi]
const LOCAL = [['Khadgawan', 23.103, 82.384, 3400], ['Chirmiri', 23.192, 82.354, 85317], ['Manendragarh', 23.217, 82.204, 33000], ['Surajpur', 23.217, 82.867, 20000], ['Jilda', 23.051, 82.476, 1500], ['Janakpur', 23.72, 81.79, 9000]];
const HINDI = { 'खड़गवां': 'khadgawan', 'खड़गवाँ': 'khadgawan', 'चिरमिरी': 'chirmiri', 'मनेन्द्रगढ़': 'manendragarh', 'मनेंद्रगढ़': 'manendragarh', 'बैकुंठपुर': 'baikunthpur', 'बैकुण्ठपुर': 'baikunthpur', 'सूरजपुर': 'surajpur', 'जिल्दा': 'jilda', 'जनकपुर': 'janakpur', 'अंबिकापुर': 'ambikapur', 'अम्बिकापुर': 'ambikapur', 'कोरबा': 'korba', 'बिलासपुर': 'bilaspur', 'रायपुर': 'raipur', 'दुर्ग': 'durg', 'भिलाई': 'bhilai', 'रायगढ़': 'raigarh', 'जगदलपुर': 'jagdalpur', 'पेंड्रा': 'pendra', 'शहडोल': 'shahdol', 'अनूपपुर': 'anuppur', 'अमरकंटक': 'amarkantak', 'दिल्ली': 'delhi', 'मुंबई': 'mumbai', 'कोलकाता': 'kolkata', 'जयपुर': 'jaipur', 'आगरा': 'agra', 'वाराणसी': 'varanasi', 'बनारस': 'varanasi', 'अयोध्या': 'ayodhya', 'प्रयागराज': 'prayagraj', 'लखनऊ': 'lucknow', 'पटना': 'patna', 'भोपाल': 'bhopal', 'इंदौर': 'indore', 'जबलपुर': 'jabalpur', 'नागपुर': 'nagpur', 'पुणे': 'pune', 'पुरी': 'puri' };
// jagah ke facts: [naam, lat, lon, fact]
const PLACE = [
  ['Delhi', 28.65, 77.23, 'Dilli: Qutub Minar 72.5 metre ooncha hai'],
  ['Agra', 27.18, 78.02, 'Agra: Taj Mahal Shah Jahan ne Mumtaz ki yaad mein banwaya'],
  ['Jaipur', 26.92, 75.82, 'Jaipur: Hawa Mahal mein 953 chhoti khidkiyan hain'],
  ['Udaipur', 24.58, 73.69, 'Udaipur: ise Jheelon ka Shehar kehte hain'],
  ['Ahmedabad', 23.03, 72.58, 'Ahmedabad: Bharat ka pehla UNESCO World Heritage City (2017)'],
  ['Mumbai', 19.0, 72.84, 'Mumbai: Bharat ki pehli passenger train 1853 mein yahin se chali'],
  ['Varanasi', 25.32, 83.01, 'Varanasi: duniya ke sabse purane base sheharon mein se ek'],
  ['Lucknow', 26.85, 80.95, 'Lucknow: Bara Imambara mein mashhoor Bhool Bhulaiya hai'],
  ['Prayagraj', 25.43, 81.85, 'Prayagraj: yahan Ganga aur Yamuna milti hain'],
  ['Patna', 25.6, 85.12, 'Patna: iska purana naam Pataliputra tha'],
  ['Gaya', 24.7, 84.99, 'Bodh Gaya: yahin Buddha ko gyaan mila'],
  ['Kolkata', 22.57, 88.36, 'Kolkata: Bharat ki pehli metro 1984 mein yahan chali'],
  ['Amritsar', 31.62, 74.87, 'Amritsar: Golden Temple ka langar roz hazaaron logon ko khilata hai'],
  ['Chandigarh', 30.74, 76.78, 'Chandigarh: shehar ka plan Le Corbusier ne banaya'],
  ['Shimla', 31.1, 77.17, 'Shimla: angrezon ki garmi ki rajdhani thi'],
  ['Leh', 34.16, 77.58, 'Leh: yeh lagbhag 3,500 metre ki oonchai par hai'],
  ['Srinagar', 34.09, 74.8, 'Srinagar: Dal Lake mein tairti sabzi mandi lagti hai'],
  ['Haridwar', 29.95, 78.16, 'Haridwar: yahan Ganga pahadon se maidan mein utarti hai'],
  ['Rishikesh', 30.1, 78.29, 'Rishikesh: ise duniya ki Yoga Capital kehte hain'],
  ['Ayodhya', 26.8, 82.2, 'Ayodhya: yeh Saryu nadi ke kinare basa hai'],
  ['Bhopal', 23.26, 77.41, 'Bhopal: ise Jheelon ki Nagri bhi kehte hain'],
  ['Khajuraho', 24.85, 79.93, 'Khajuraho: yahan ke mandir UNESCO World Heritage hain'],
  ['Nagpur', 21.15, 79.09, 'Nagpur: santre ke liye mashhoor, Orange City'],
  ['Pune', 18.52, 73.86, 'Pune: Shaniwar Wada Peshwaon ka mahal tha'],
  ['Nashik', 20.0, 73.79, 'Nashik: Kumbh Mela ke chaar sthanon mein se ek'],
  ['Aurangabad', 19.88, 75.34, 'Paas mein Ellora: Kailasa mandir ek hi chattan se kaata gaya'],
  ['Surat', 21.17, 72.83, 'Surat: duniya ke zyadatar heere yahin tarashe jaate hain'],
  ['Kevadia', 21.84, 73.72, 'Statue of Unity: 182 metre, duniya ki sabse oonchi murti'],
  ['Jodhpur', 26.28, 73.02, 'Jodhpur: neele gharon ki wajah se Blue City'],
  ['Jaisalmer', 26.91, 70.92, 'Jaisalmer: is kile ke andar aaj bhi log rehte hain'],
  ['Ajmer', 26.45, 74.64, 'Ajmer: yahan Khwaja Moinuddin Chishti ki dargah hai'],
  ['Hyderabad', 17.38, 78.48, 'Hyderabad: Charminar 1591 mein bana'],
  ['Bengaluru', 12.97, 77.59, 'Bengaluru: Bharat ki Silicon Valley'],
  ['Mysuru', 12.3, 76.65, 'Mysuru: Dasara par mahal lakhon bulb se jagmagata hai'],
  ['Hampi', 15.34, 76.46, 'Hampi: Vijayanagara samrajya ki rajdhani thi'],
  ['Panaji', 15.49, 73.83, 'Goa: kshetrafal mein Bharat ka sabse chhota rajya'],
  ['Chennai', 13.08, 80.27, 'Chennai: Marina Beach Bharat ka sabse lamba shehri beach hai'],
  ['Madurai', 9.92, 78.12, 'Madurai: yahan Meenakshi Amman mandir hai'],
  ['Kanyakumari', 8.09, 77.55, 'Kanyakumari: Bharat ki mukhya bhoomi ka dakshini chhor'],
  ['Kochi', 9.97, 76.26, 'Kochi: yahan bade Chinese fishing nets lage hain'],
  ['Puri', 19.81, 85.83, 'Puri: har saal Jagannath Rath Yatra nikalti hai'],
  ['Konark', 19.89, 86.1, 'Konark: Surya mandir ek vishal rath jaisa bana hai'],
  ['Guwahati', 26.14, 91.74, 'Guwahati: Brahmaputra ke kinare basa Purvottar ka dwar'],
  ['Darjeeling', 27.04, 88.26, 'Darjeeling: iski Toy Train UNESCO World Heritage hai'],
  ['Shillong', 25.57, 91.88, 'Meghalaya: naam ka matlab hai “badalon ka ghar”'],
  ['Kanpur', 26.45, 80.33, 'Kanpur: chamde ke udyog ke liye duniya mein mashhoor'],
  ['Gwalior', 26.22, 78.18, 'Gwalior: pahadi par bana kila lagbhag 3 km lamba hai'],
  ['Indore', 22.72, 75.86, 'Indore: raat ka Sarafa Bazaar khane ke liye mashhoor hai'],
  ['Ujjain', 23.18, 75.78, 'Ujjain: yahan Mahakaleshwar Jyotirlinga hai'],
  ['Ranchi', 23.34, 85.31, 'Ranchi: jharnon ka shehar, City of Waterfalls'],
  ['Dubai', 25.2, 55.27, 'Dubai: Burj Khalifa 828 metre ooncha hai']
];

let layers = [], cities = [], grid = {}, roads = [], graph = null;
let all = null, days = {}, sample = true, T = null, facts = [], t = 0, playing = false, busy = false, cancel = false, blob = null, fileName = '';

/* ---------- map data ---------- */
/** Dheema net: 25 second me jawab na aaye to dobara, kul 4 koshish */
async function getJson(u) { for (let n = 0; ; n++) try { const r = await fetch(u, { signal: AbortSignal.timeout(25000 + n * 15000) }); if (!r.ok) throw Error(u); return await r.json(); } catch (e) { if (n >= 3) throw e; $('stat').textContent = 'Net dheema hai, map dobara load kar rahe hain…'; await new Promise(q => setTimeout(q, 1500)); } }
let loadBad = false; const WAIT = () => loadBad ? 'Map load nahi hua. Internet dekhiye, phir “Yeh rasta map par dikhao” dabaiye.' : 'Map abhi load ho raha hai. Thoda rukiye, phir dabaiye.';
async function load() {
  const [c, ...maps] = await Promise.all(['cities.json', ...(document.body.dataset.map || 'map.json').split(' ')].map(getJson));
  const m = maps.flat();
  cities = c.map(a => ({ n: a[0], lat: a[1], lon: a[2], p: a[3], cc: a[4], st: a[5], x: mx(a[2]), y: my(a[1]) }));
  for (const [n, lat, lon, p] of LOCAL) if (!cities.some(q => q.n == n && hav(q.lat, q.lon, lat, lon) < 15)) cities.push({ n, lat, lon, p, cc: 'IN', st: '37', x: mx(lon), y: my(lat) }); cities.sort((a, b) => b.p - a.p);
  for (const q of cities) (grid[Math.floor(q.lat) + ',' + Math.floor(q.lon)] ||= []).push(q);
  for (const [k, big, rs] of m) for (const r of rs) {
    const p = new Path2D(); let b = [1e9, 1e9, -1e9, -1e9];
    for (let i = 0; i < r.length; i += 2) {
      const x = mx(r[i]), y = my(r[i + 1]); i ? p.lineTo(x, y) : p.moveTo(x, y);
      b = [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)];
    }
    layers.push({ k, big, p, b }); if (k == 'road') roads.push(r);
  }
}
const near = (lat, lon, km, minP = 0) => {
  const o = [], a = Math.floor(lat), b = Math.floor(lon);
  for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) for (const c of grid[i + ',' + j] || []) if (c.p >= minP) { const d = hav(lat, lon, c.lat, c.lon); if (d <= km) o.push([d, c]); }
  return o.sort((x, y) => x[0] - y[0]);
};

/* ---------- shehar se shehar, highway par ---------- */
function mkGraph() {
  const id = new Map(), N = [], A = [], g2 = {};
  const node = (lo, la) => { const k = lo + ',' + la; let i = id.get(k); if (i === undefined) { i = N.length; id.set(k, i); N.push([la, lo]); A.push([]); (g2[Math.floor(la * 10) + ',' + Math.floor(lo * 10)] ||= []).push(i); } return i; };
  const link = (a, b, f = 1) => { if (a == b) return; const d = hav(...N[a], ...N[b]); A[a].push([b, d, d * f]); A[b].push([a, d, d * f]); };
  const ends = [];
  for (const r of roads) { let q = -1; for (let i = 0; i < r.length; i += 2) { const n = node(r[i], r[i + 1]); if (q >= 0) { const [la, lo] = N[q], k = Math.ceil(hav(la, lo, r[i + 1], r[i]) / 4); for (let j = 1; j < k; j++) { const z = node(lo + (r[i] - lo) * j / k, la + (r[i + 1] - la) * j / k); link(q, z); q = z; } link(q, n); } else ends.push(n); q = n; } ends.push(q); }
  const close = (la, lo, w) => { const o = [], a = Math.floor(la * 10), b = Math.floor(lo * 10); for (let i = a - w; i <= a + w; i++) for (let j = b - w; j <= b + w; j++) o.push(...g2[i + ',' + j] || []); return o; };
  for (const e of ends) if (A[e].length < 2) { let best = -1, bd = 6; for (const n of close(...N[e], 1)) if (n != e && !A[e].some(z => z[0] == n)) { const d = hav(...N[e], ...N[n]); if (d < bd) { bd = d; best = n; } } if (best >= 0) link(e, best, 1.5); }
  // tukde jode: chhote hisson ko sabse bade highway jaal se milao
  const comp = new Int32Array(N.length).fill(-1), size = [];
  for (let i = 0; i < N.length; i++) if (comp[i] < 0) { const q = [i]; let n = 0; comp[i] = size.length; while (q.length) { const u = q.pop(); n++; for (const [v] of A[u]) if (comp[v] < 0) { comp[v] = size.length; q.push(v); } } size.push(n); }
  const main = size.indexOf(Math.max(...size)), best = new Map(), ok = new Set([main]);
  for (let i = 0; i < N.length; i++) if (comp[i] != main) for (const n of close(...N[i], 2)) if (comp[n] == main) { const d = hav(...N[i], ...N[n]), b = best.get(comp[i]); if (d < 20 && (!b || d < b[0])) best.set(comp[i], [d, i, n]); }
  for (const [c, [, i, n]] of best) { link(i, n, 1.3); ok.add(c); }
  graph = { N, A, close, use: i => ok.has(comp[i]) };
}
function road(a, b) {
  if (!graph) mkGraph(); const { N, A, close, use } = graph;
  const snap = c => { let best = -1, bd = 70; for (const n of close(c.lat, c.lon, 7)) if (use(n)) { const d = hav(c.lat, c.lon, ...N[n]); if (d < bd) { bd = d; best = n; } } return best; };
  const s = snap(a), e = snap(b); if (s < 0 || e < 0) return null;
  const D = new Float64Array(N.length).fill(Infinity), P = new Int32Array(N.length).fill(-1), H = [[0, s]]; D[s] = 0;
  const pop = () => { const r = H[0], l = H.pop(); if (H.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[c][0] >= l[0]) break; H[i] = H[c]; i = c; } H[i] = l; } return r; };
  const push = v => { let i = H.length; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= v[0]) break; H[i] = H[p]; i = p; } H[i] = v; };
  while (H.length) { const [d, u] = pop(); if (u == e) break; if (d > D[u]) continue; for (const [v, , w] of A[u]) if (d + w < D[v]) { D[v] = d + w; P[v] = u; push([D[v], v]); } }
  if (D[e] + hav(a.lat, a.lon, ...N[s]) + hav(b.lat, b.lon, ...N[e]) > 2 * hav(a.lat, a.lon, b.lat, b.lon) + 15) return null; // mota naksha bahut ghuma raha ho to seedhi line behtar
  const o = []; for (let u = e; u >= 0; u = P[u]) o.push(N[u]); return o.reverse();
}
const clean = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const SEP = /[,;\n|/]|→|->|—|–|\s-\s|\s(?:se|to|via|aur|and|से|और|होते हुए)(?=\s)/i, placeC = {}; let lastGeo = 0, stops = [];
/** Chhota gaon / Hindi naam: OpenStreetMap ki khoj (sirf likha hua naam jaata hai). [{ n, lat, lon, p }] */
async function geo(name) {
  const k = name.toLowerCase(); if (placeC[k]) return placeC[k];
  for (const cc of ['&countrycodes=in', '']) {
    const w = lastGeo + 1100 - Date.now(); if (w > 0) await new Promise(r => setTimeout(r, w)); lastGeo = Date.now(); // niyam: 1 second me 1
    const r = await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=8&accept-language=en&q=' + encodeURIComponent(name) + cc, { referrerPolicy: 'origin', credentials: 'omit', signal: AbortSignal.timeout(12000) }); if (!r.ok) throw Error('geo');
    // Pehle gaon / shehar, phir railway station, aakhir me zila (zile ka beech shehar se door hota hai)
    const j = await r.json(), kind = [q => q.category == 'place' && /^(city|town|village|hamlet|suburb|municipality|locality|neighbourhood|quarter)$/.test(q.type), q => q.category == 'railway' && q.type == 'station', q => /^(place|boundary)$/.test(q.category)];
    const o = (kind.map(f => j.filter(f)).find(a => a.length) || []).map(q => ({ n: String(q.name || name).split(/[,(]/)[0].trim().slice(0, 30), lat: +q.lat, lon: +q.lon, p: 1e4 * (1 + 9 * (+q.importance || 0)) ** 2 }));
    if (o.length) return placeC[k] = o;
  }
  return [];
}
/** Ek naam ke kai shehar ho to safar ke baaki shehron ke paas wala, par bahut bade shehar ko pehle */
const pickNear = (list, ref) => !ref || list.length < 2 ? list[0] : list.map(c => [(hav(c.lat, c.lon, ref.lat, ref.lon) + 30) / Math.sqrt(Math.max(c.p, 1000)), c]).sort((a, b) => a[0] - b[0])[0][1];
for (const k in HINDI) ALIAS[clean(k)] = HINDI[k];
async function byNames(txt, net) {
  const names = (' ' + txt + ' ').split(SEP).map(s => s.trim().replace(/\s+(tak|तक)$/i, '')).filter(Boolean).slice(0, 25), miss = [], opts = []; let netBad = false;
  for (const n of names) {
    let k = clean(n); k = ALIAS[k] || k;
    const z = PLACE.find(p => clean(p[0]) == k); let c = k ? cities.filter(c => c.cc == 'IN' && clean(c.n) == k) : [];
    if (!c.length && z) c = [{ n: z[0], lat: z[1], lon: z[2], p: 1e6 }];
    if (!c.length && net && B.road) { say(`${n} dhoondh rahe hain…`); try { c = await geo(n); } catch { netBad = true; } }
    if (!c.length && k) c = cities.filter(c => clean(c.n) == k).slice(0, 1);
    if (!c.length && k.length > 3) c = cities.filter(c => c.cc == 'IN' && clean(c.n).startsWith(k)).slice(0, 1);
    c.length ? opts.push(c) : miss.push(n);
  }
  if (miss.length) return { err: 'Yeh naam nahi mile: ' + miss.join(', ') + (netBad ? '. Internet dekh kar dobara dabaiye.' : '. Spelling dekhiye, ya naam ke saath zila likhiye (jaise: Khadgawan Koriya).') };
  const sureOne = opts.find(c => c.length == 1)?.[0], got = [];
  opts.forEach((c, i) => { const q = pickNear(c, got[i - 1] || (opts[i + 1]?.length == 1 ? opts[i + 1][0] : sureOne || opts[i + 1]?.[0])); got.push(q); });
  for (let i = got.length - 1; i > 0; i--) if (hav(got[i].lat, got[i].lon, got[i - 1].lat, got[i - 1].lon) < .3) got.splice(i, 1);
  if (got.length < 2) return { err: 'Kam se kam do alag jagah likhiye, beech mein comma lagakar. Jaise: Ambikapur, Raipur' };
  const pts = []; let straight = 0, rough = 0, fly = 0; osm = false;
  if (net && B.road) { say('Road ka rasta dekh rahe hain…'); lateAt = Infinity; down = 0; }
  const legs = net && B.road ? await Promise.all(got.slice(1).map((b, i) => osrm([got[i], b]).then(l => l?.[0], () => null))) : [];
  for (let i = 1; i < got.length; i++) {
    const a = got[i - 1], b = got[i]; if (a == b) continue; const st = hav(a.lat, a.lon, b.lat, b.lon); let r = null;
    const l = legs[i - 1]; if (l && l.km < st * 3 + 100 && l.pts.length > 1) { const k = l.km / plen(l.pts); for (const p of l.pts) pts.push({ ...p, m: 'car', k: pts.length ? k : 1 }); osm = true; continue; }
    r = road(a, b); if (r) rough++;
    if (!r) st > 400 ? fly++ : straight++;
    pts.push({ lat: a.lat, lon: a.lon, m: r ? 'car' : hav(a.lat, a.lon, b.lat, b.lon) > 400 ? 'plane' : 'car' });
    if (r) for (const p of r) pts.push({ lat: p[0], lon: p[1], m: 'car' });
    pts.push({ lat: b.lat, lon: b.lon, m: r ? 'car' : hav(a.lat, a.lon, b.lat, b.lon) > 400 ? 'plane' : 'car' });
  }
  srcTxt = straight ? 'Kuch hisse mein road nahi mili, wahan seedhi doori hai. Asli km thoda zyada hoga.' : fly && !osm && !rough ? 'Hawai jahaz ki seedhi doori.' : rough ? 'Lagbhag km, mote highway naksha se.' : 'Road ke asli raste se.';
  return { pts, straight, fly, got, names: got.map(c => c.n) };
}

/* ---------- Timeline file ---------- */
const mode = s => { s = String(s || '').toUpperCase(); return /FLY|PLANE/.test(s) ? 'plane' : /TRAIN|SUBWAY|TRAM|RAIL/.test(s) ? 'train' : /BUS/.test(s) ? 'bus' : /CYCL|BIKE/.test(s) ? 'bike' : /WALK|RUN|FOOT/.test(s) ? 'walk' : /VEHICLE|DRIV|CAR|TAXI/.test(s) ? 'car' : ''; };
const ll = s => { if (!s) return null; if (typeof s == 'object') { if (s.latLng) return ll(s.latLng); if (s.latitudeE7 != null) return [s.latitudeE7 / 1e7, s.longitudeE7 / 1e7]; if (s.latE7 != null) return [s.latE7 / 1e7, s.lngE7 / 1e7]; return null; } const m = String(s).match(/-?\d+(\.\d+)?/g); return m && m.length > 1 ? [+m[0], +m[1]] : null; };
function parse(txt) {
  const pts = [], acts = [], visits = [], add = (c, tm, m) => { if (c && isFinite(tm) && Math.abs(c[0]) <= 90 && Math.abs(c[1]) <= 180 && (c[0] || c[1])) pts.push({ lat: c[0], lon: c[1], t: +tm, m: m || '' }); }, D = s => Date.parse(s);
  if (/^\s*</.test(txt)) {
    let i = 0; for (const e of new DOMParser().parseFromString(txt, 'text/xml').querySelectorAll('trkpt,rtept')) { const q = e.querySelector('time'); add([+e.getAttribute('lat'), +e.getAttribute('lon')], q ? D(q.textContent) : i++); }
    pts.forEach(p => { if (p.t < 1e9) p.t = null; }); ACT = []; return pts;
  }
  const j = JSON.parse(txt), seg = Array.isArray(j) ? j : j.semanticSegments || [];
  for (const s of seg) {
    const a = D(s.startTime), b = D(s.endTime);
    for (const p of s.timelinePath || []) add(ll(p.point), p.time ? D(p.time) : a + (+p.durationMinutesOffsetFromStartTime || 0) * 6e4);
    if (s.activity) { const m = mode(s.activity.topCandidate?.type); acts.push([a, b, m, +s.activity.distanceMeters / 1000 || 0]); add(ll(s.activity.start), a, m); add(ll(s.activity.end), b, m); }
    if (s.visit) { const c = ll(s.visit.topCandidate?.placeLocation); add(c, a); if (b > a) visits.push([a, b]); }
  }
  for (const o of j.timelineObjects || []) {
    const s = o.activitySegment, v = o.placeVisit;
    if (s) { const d = s.duration || {}, a = D(d.startTimestamp) || +d.startTimestampMs, b = D(d.endTimestamp) || +d.endTimestampMs, m = mode(s.activityType); acts.push([a, b, m, (+s.waypointPath?.distanceMeters || +s.simplifiedRawPath?.distanceMeters || +s.distance || 0) / 1000]); add(ll(s.startLocation), a, m); const w = s.simplifiedRawPath?.points || s.waypointPath?.waypoints || []; w.forEach((p, i) => add(ll(p), a + (b - a) * (i + 1) / (w.length + 1), m)); add(ll(s.endLocation), b, m); }
    if (v) { const d = v.duration || {}; add(ll(v.location), D(d.startTimestamp) || +d.startTimestampMs); }
  }
  for (const l of j.locations || []) if (!(l.accuracy > 200)) add(ll(l), D(l.timestamp) || +l.timestampMs);
  pts.sort((a, b) => a.t - b.t); acts.sort((a, b) => a[0] - b[0]);
  let k = 0; for (const p of pts) { while (k < acts.length - 1 && acts[k][1] < p.t) k++; const a = acts[k]; if (a && p.t >= a[0] && p.t <= a[1]) { p.ai = k; if (!p.m) p.m = a[2]; } }
  // Ek jagah ruke hue GPS idhar-udhar hilta hai: woh km me na jude
  visits.sort((a, b) => a[0] - b[0]); let v = 0; const still = p => { while (v < visits.length - 1 && visits[v][1] < p.t) v++; const q = visits[v]; return q && p.ai === undefined && p.t > q[0] && p.t < q[1]; };
  ACT = acts;
  const o = [];
  for (const p of pts) {
    if (still(p)) continue; const q = o[o.length - 1]; if (q) { const d = hav(q.lat, q.lon, p.lat, p.lon), h = Math.max((p.t - q.t) / 36e5, 1e-3); if (d < (p.ai === undefined && !p.m ? .1 : .03) && p.ai === q.ai) continue; if (d > 3 && d / h > 1200) continue; if (!p.m && d > 150 && d / h > 250) p.m = 'plane'; }
    o.push(p);
  }
  return o;
}
const dkey = tm => { const d = new Date(tm); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dshow = tm => { const d = new Date(tm); return d.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getFullYear(); };
const addDays = (k, n) => { const [y, m, d] = k.split('-').map(Number); return dkey(new Date(y, m - 1, d + n)); };

/* ---------- sahi km: Google ka naapa hua km + asli road (OSRM, OpenStreetMap) ---------- */
let ACT = [], roadC = {}, rawTrip = null, mul = 1, osm = false, srcTxt = '', gen = 0;
const plen = a => { let d = 0; for (let i = 1; i < a.length; i++) d += hav(a[i - 1].lat, a[i - 1].lon, a[i].lat, a[i].lon); return d; };
const ROAD = /^(car|bus|bike)$/, OSRM = 'https://routing.openstreetmap.de/routed-car/route/v1/driving/';
function unpoly(str) { const o = []; let i = 0, la = 0, lo = 0; const n = () => { let b, sh = 0, v = 0; do { b = str.charCodeAt(i++) - 63; v |= (b & 31) << sh; sh += 5; } while (b >= 32); return v & 1 ? ~(v >> 1) : v >> 1; }; while (i < str.length) { la += n(); lo += n(); o.push({ lat: la / 1e5, lon: lo / 1e5 }); } return o; }
let lastReq = 0, lateAt = Infinity, flying = 0, pumpT = 0, down = 0, queue = [];
/** Points (lat, lon) ke beech road: [{ km, pts }] har hisse ka; na mile to null. B = har point ki disha.
 *  Service 1 second me 1 hi sawaal leti hai, isliye ek saath aaye kai hisse jodkar ek hi sawaal me jaate hain (100 points tak) */
function osrm(W, B = []) {
  return new Promise((ok, no) => { if (Date.now() > lateAt) return no(Error('late')); queue.push({ W, B, ok, no, gen }); pump(); });
}
function pump() { clearTimeout(pumpT); if (queue.length && flying < 2) pumpT = setTimeout(send, Math.max(25, lastReq + 1100 - Date.now())); }
async function send() {
  queue = queue.filter(q => { const e = q.gen != gen ? 'purana' : Date.now() > lateAt ? 'late' : ''; if (e) q.no(Error(e)); return !e; }); if (!queue.length) return;
  // Samay ke kram me, taaki ek safar ke ant se agle ki shuruaat paas ho; bade kram wale tukde (cap) phir se jaanche jaate hain
  queue.sort((a, b) => (a.W[0].t || 0) - (b.W[0].t || 0)); const cap = queue[0].cap || 1e9, set = []; let n = 0, km = 0;
  while (queue.length && set.length < cap) { const q = queue[0], z = set[set.length - 1]?.W.at(-1), d = plen(q.W) + (z ? plen([z, q.W[0]]) : 0); if (set.length && (n + q.W.length > 100 || km + d > 1500)) break; n += q.W.length; km += d; set.push(queue.shift()); }
  lastReq = Date.now(); flying++; pump();
  try {
    const W = set.flatMap(q => q.W), B = set.flatMap(q => q.W.map((_, i) => q.B[i] || '')), url = OSRM + W.map(p => p.lon.toFixed(5) + ',' + p.lat.toFixed(5)).join(';') + '?overview=false&steps=true&geometries=polyline&continue_straight=false' + (B.some(Boolean) ? '&bearings=' + B.join(';') : '');
    let r; for (let k = 0; ; k++) { try { r = await fetch(url, { referrerPolicy: 'origin', credentials: 'omit', signal: AbortSignal.timeout(15000) }); if (r.status == 429 || r.status >= 500) throw Error('busy'); break; } catch (e) { if (k || down) throw e; await new Promise(q => setTimeout(q, 2500)); lastReq = Date.now(); } }
    const j = await r.json(); down = 0;
    if (j.code == 'Ok') { let o = 0; for (const q of set) { const w = j.waypoints.slice(o, o + q.W.length); q.ok(j.routes[0].legs.slice(o, o + q.W.length - 1).map((l, i) => ({ km: l.distance / 1000, snap: Math.max(w[i].distance, w[i + 1].distance), pts: l.steps.flatMap(x => unpoly(x.geometry)) }))); o += q.W.length; } }
    else if (set.length == 1) set[0].ok(null);
    else { const c = Math.ceil(set.length / 2); set.forEach(q => q.cap = c); queue.unshift(...set); } // ek kharab point poore sawaal ko rok deta hai: aadha-aadha karke
  } catch (e) { down++; set.forEach(q => q.no(e)); if (down > 1) queue.splice(0).forEach(q => q.no(e)); }
  flying--; pump();
}
/** Har point line se kitni door (km) */
function offs(A, line) {
  const cs = Math.cos(A[0].lat * rad), X = p => p.lon * 111.32 * cs, Y = p => p.lat * 110.57, L = line.map(p => [X(p), Y(p)]);
  return A.map(p => { const x = X(p), y = Y(p); let m = 1e9; for (let i = 1; i < L.length; i++) { const [ax, ay] = L[i - 1], [bx, by] = L[i], dx = bx - ax, dy = by - ay, q = dx * dx + dy * dy, u = q ? clamp(((x - ax) * dx + (y - ay) * dy) / q, 0, 1) : 0, d = Math.hypot(x - ax - u * dx, y - ay - u * dy); if (d < m) m = d; } return m; });
}
const brg = (a, b) => Math.round((Math.atan2((b.lon - a.lon) * Math.cos(a.lat * rad), b.lat - a.lat) / rad + 360) % 360);
/** Ek gaadi wala hissa (Timeline activity) road par: pehle shuru se ant tak ka rasta; file ka jo point sabse door ho sirf usi se
 *  hokar dobara. Har point ko rasta-point banane se GPS ki galti par km badh jata tha. Rasta file se na mile to null */
async function onRoad(A) {
  const r = await oneRoad(A); if (r || A.length < 7 || plen(A) < 3) return r;
  // Lamba / ghuma-phira rasta ek baar me na mile to do hisson me: jitna mile utna asli road, baaki file ke points
  const h = A.length >> 1, x = A.slice(0, h + 1), y = A.slice(h), [a, b] = await Promise.all([onRoad(x), onRoad(y)]); if (!a && !b) return null;
  return [...(a || x), ...(b || y).slice(1)];
}
async function oneRoad(A) {
  const last = A.length - 1, L = plen(A); let W = [0, last];
  for (let n = 0; n < 8; n++) {
    const b = W.length > 2 ? W.map(i => i == 0 || i == last ? '' : brg(A[i - 1], A[i + 1]) + ',70') : null; // disha: doosri taraf ki sadak na pakde
    let l = await osrm(W.map(i => A[i]), b || []); if (!l && b) l = await osrm(W.map(i => A[i])); if (!l) return null;
    const pts = l.flatMap(q => q.pts); if (pts.length < 2) return null; const o = offs(A, pts); let w = 0, wi = -1; o.forEach((d, i) => { if (d > w && !W.includes(i)) { w = d; wi = i; } });
    if (Math.max(...o) <= .25 || (n == 7 && Math.max(...o) <= .6)) {
      const km = l.reduce((q, x) => q + x.km, 0), g = plen(pts) || 1, a = A[0], z = A[last]; if (km < L * .85 || km > L * 2.6 + 1.5) return null; let d = 0;
      return pts.map((p, i) => { if (i) d += plen([pts[i - 1], p]); return { ...p, t: a.t == null ? null : a.t + (z.t - a.t) * Math.min(1, d / g), m: z.m, ai: z.ai, k: km / g }; });
    }
    if (wi < 0) return null; W = [...W, wi].sort((x, y) => x - y);
  }
  return null;
}
/** Chune hue points -> sahi km wale points. road = internet se asli road bhi */
async function exact(p, road, tick = () => {}) {
  const groups = []; for (const q of p) {
    const g = groups[groups.length - 1], z = g?.a[g.a.length - 1];
    // Jis hisse par Google ne kuch nahi likha: lambe thehraav par naya hissa
    const stop = z && q.ai === undefined && q.t - z.t > 6e5 && hav(z.lat, z.lon, q.lat, q.lon) < 1;
    g && g.ai === q.ai && !stop ? g.a.push(q) : groups.push({ ai: q.ai, a: [q] });
  }
  // Prakar likha ho to wahi; na likha ho to raftaar se: 12 se 160 km/ghanta = gaadi
  const byRoad = g => { const m = g.ai === undefined ? '' : ACT[g.ai]?.[2]; if (m) return ROAD.test(m); if (g.a.some(q => q.m && !ROAD.test(q.m))) return false; const v = plen(g.a) / Math.max((g.a[g.a.length - 1].t - g.a[0].t) / 36e5, 1e-3); return v > 12 && v < 160; };
  const todo = road ? groups.filter(g => byRoad(g) && g.a.length > 1 && plen(g.a) > .3).sort((x, y) => plen(y.a) - plen(x.a)).slice(0, 80) : [];
  let done = 0, fail = 0, roadKm = 0, gKm = 0, all = 0; const my = gen; down = 0; lateAt = Date.now() + 40000; if (todo.length) tick(0, todo.length);
  await Promise.all(todo.map(async g => {
    const key = g.a[0].t + ':' + g.a[g.a.length - 1].t + ':' + g.a.length;
    if (roadC[key] === undefined) { try { roadC[key] = await onRoad(g.a); } catch { fail++; } }
    if (my != gen) return; if (roadC[key]) { g.a = roadC[key]; g.road = true; } tick(++done, todo.length);
  })); lateAt = Infinity;
  if (my != gen) return null;
  for (const g of groups) {
    let L = 0; for (let i = 1; i < g.a.length; i++) L += plen([g.a[i - 1], g.a[i]]) * (g.a[i].k || 1);
    // Google ne us hisse ka jo km naapa hai woh road se bahut zyada ho (beech me ghoomkar gaye) to Google ka, warna road ka
    const G = g.ai === undefined || cut.has(g.ai) ? 0 : ACT[g.ai]?.[3] || 0, whole = G && L > .05 && G > L * .6 && G < L * 2.5;
    if (g.road && !(whole && G > L * 1.15 && G < L * 2)) { roadKm += L; all += L; continue; }
    if (whole) { const f = G / L; g.a = g.a.map(q => ({ ...q, k: (q.k || 1) * f })); gKm += G; all += G; } else all += L;
  }
  osm = groups.some(g => g.road);
  srcTxt = roadKm > all * .5 ? 'Road ke asli raste se.' : gKm > all * .5 ? 'Google ke naape hue km se.' : 'File ke points jodkar.'; if (fail) srcTxt += ` ${fail} hisse baaki reh gaye, unka km file se hai. Button dobara dabaiye, wahi baaki hisse nikalenge.`;
  return groups.flatMap(g => g.a);
}

/* ---------- safar taiyar karna ---------- */
function setTrip(raw, f = 1) {
  const L2 = (a, b) => hav(a.lat, a.lon, b.lat, b.lon) * (b.k || 1) * f;
  if (raw.length < 2) { say('Is samay mein koi safar nahi mila. Doosri tareekh chuniye.', 1); return false; }
  let tot = 0; for (let i = 1; i < raw.length; i++) tot += L2(raw[i - 1], raw[i]);
  if (tot < .2) { say('Is samay mein safar 200 metre se kam hai. Doosri tareekh chuniye.', 1); return false; }
  const P = []; let d = 0, w = 0, held = 0, last = null; const eps = tot / 15000;
  for (const r of raw) {
    if (!last) { P.push({ ...r, d: 0, w: 0, x: mx(r.lon), y: my(r.lat) }); last = r; continue; }
    held += L2(last, r); const prev = P[P.length - 1];
    last = r; if (held < eps && r !== raw[raw.length - 1]) continue;
    const x = mx(r.lon), y = my(r.lat), n = held > 200 ? 48 : 1, dw = held > 120 ? 120 + (held - 120) * .25 : held;
    const bend = r.m == 'plane' ? .12 : 0, dx = x - prev.x, dy = y - prev.y, x0 = prev.x, y0 = prev.y, sg = dx > 0 ? 1 : -1;
    for (let i = 1; i <= n; i++) {
      const f = i / n, b = bend * 4 * f * (1 - f), X = x0 + dx * f + dy * b * sg, Y = y0 + dy * f - dx * b * sg;
      P.push({ lat: invLat(Y), lon: X / S0 * 360 - 180, t: r.t == null ? null : prev.t + (r.t - prev.t) * f, m: r.m, d: d + held * f, w: w + dw * f, x: X, y: Y });
    }
    d += held; w += dw; held = 0;
  }
  T = { P, km: d, W: w }; const N = 400; T.keys = [];
  // nazdeeki shehar aur rajya
  const seen = new Map(), st = new Set(); let cur = '';
  for (let i = 0; i <= N; i++) {
    const p = at(i / N), a = [...near(p.lat, p.lon, 40, 12000), ...stops.map(q => [hav(p.lat, p.lon, q.lat, q.lon), q]).filter(q => q[0] < 40)].sort((x, y) => x[0] - y[0]), big = near(p.lat, p.lon, 14, 100000)[0]; if (a[0]) cur = a[0][1].n; p.n = cur;
    if (big && !seen.has(big[1])) seen.set(big[1], p.d); if (a[0]?.[0] < 14 && STATE[a[0][1].st]) st.add(STATE[a[0][1].st]); T.keys.push(p);
  }
  T.cities = seen.size; T.states = [...st]; days = {};
  for (let i = 1; i < P.length; i++) if (P[i].t) { const k = dkey(P[i].t); days[k] = (days[k] || 0) + P[i].d - P[i - 1].d; }
  T.days = days; T.nd = Object.values(days).filter(v => v > .5).length;
  T.top = Object.entries(days).sort((a, b) => b[1] - a[1])[0];
  let b = [1e9, 1e9, -1e9, -1e9]; for (const p of P) b = [Math.min(b[0], p.x), Math.min(b[1], p.y), Math.max(b[2], p.x), Math.max(b[3], p.y)]; T.b = b;
  rawTrip = raw; mul = f; $('tkm').value = T.km < 20 ? T.km.toFixed(1) : Math.round(T.km); $('ksrc').textContent = f != 1 ? '' : srcTxt; $('kbox').hidden = false;
  mkFacts(); setup(); t = 0; draw(ctx, t); drop(); stat(); return true;
}
function at(f) { // f: 0..1 safar ka hissa
  const P = T.P, w = clamp(f, 0, 1) * T.W; let a = 0, b = P.length - 1; while (b - a > 1) { const m = (a + b) >> 1; P[m].w <= w ? a = m : b = m; }
  const p = P[a], q = P[b], u = q.w > p.w ? (w - p.w) / (q.w - p.w) : 0, L = k => p[k] + (q[k] - p[k]) * u;
  return { i: a, x: L('x'), y: L('y'), d: L('d'), lat: L('lat'), lon: L('lon'), t: q.t == null ? null : L('t'), m: q.m };
}
const atKm = km => { const P = T.P; let a = 0, b = P.length - 1; while (b - a > 1) { const m = (a + b) >> 1; P[m].d <= km ? a = m : b = m; } const p = P[a], q = P[b], u = q.d > p.d ? clamp((km - p.d) / (q.d - p.d), 0, 1) : 0; return { f: (p.w + (q.w - p.w) * u) / T.W, x: p.x + (q.x - p.x) * u, y: p.y + (q.y - p.y) * u }; };

function mkFacts() {
  const F = [], km = T.km, add = (k, s) => F.push({ km: Math.round(clamp(k, 0, km) * 10) / 10, s, on: true });
  for (const [, la, lo, s] of PLACE) { let bd = 18, bk = -1; for (const p of T.P) { if (Math.abs(p.lat - la) > .3 || p.m == 'plane') continue; const d = hav(p.lat, p.lon, la, lo); if (d < bd) { bd = d; bk = p.d; } } if (bk >= 0) add(bk, s); }
  const dm = hav(28.65, 77.23, 19.07, 72.88);
  add(km * .16, km < 60 ? `Itna paidal chalte to lagbhag ${nf(km * 1300)} kadam lagte` : `${nf(km)} km = lagbhag ${nf(km * 1000 / 828)} Burj Khalifa ek ke upar ek`);
  add(km * .5, `Aadha safar poora: ${km < 20 ? (km / 2).toFixed(1) : nf(km / 2)} km`);
  if (km > 300) add(km * .33, km > dm ? `Poora safar Delhi-Mumbai ki seedhi doori ka ${(km / dm).toFixed(1)} guna hai` : `Poora safar Delhi-Mumbai ki seedhi doori ka ${nf(km / dm * 100)}% hai`);
  if (km > 800) add(km * .7, `Yeh Dharti ke poore chakkar ka ${(km / 40075 * 100).toFixed(1)}% hai`);
  if (T.top && T.nd > 1) { const p = T.P.find(p => p.t && dkey(p.t) == T.top[0]); add(p.d + T.top[1] * .4, `Sabse lamba din: ${dshow(p.t)}, ${nf(T.top[1])} km`); }
  const s = T.P[0]; let far = [0, 0]; for (const p of T.P) { const d = hav(s.lat, s.lon, p.lat, p.lon); if (d > far[0]) far = [d, p.d]; }
  if (far[0] > 5 && far[1] < km * .93) add(far[1], `Yahan aap shuruaat se sabse door the: seedhi ${nf(far[0])} km`);
  facts = F.sort((a, b) => a.km - b.km); showFacts();
}
function showFacts() {
  const box = $('facts'); box.textContent = '';
  facts.forEach(f => {
    const r = document.createElement('div'), mk = (tag, o) => Object.assign(document.createElement(tag), o);
    const c = mk('input', { type: 'checkbox', checked: f.on, ariaLabel: 'Fact dikhao' }), k = mk('input', { type: 'number', min: 0, step: 'any', value: f.km, ariaLabel: 'Kis km par' }), s = mk('input', { className: 't', value: f.s, maxLength: 110, ariaLabel: 'Fact' }), x = mk('button', { textContent: 'Hatao' });
    c.onchange = () => { f.on = c.checked; edited(); }; k.onchange = () => { f.km = clamp(+k.value || 0, 0, T.km); k.value = f.km; edited(); }; s.oninput = () => { f.s = s.value; edited(); }; x.onclick = () => { facts = facts.filter(z => z !== f); showFacts(); edited(); };
    r.append(c, k, s, x); box.append(r);
  });
}
const edited = () => { setup(); drop(); if (!playing) draw(ctx, t); };

/* ---------- video ka hisaab: camera, facts ka samay ---------- */
const IN = 1.8, OUT = 3.6, dur = () => $('dur').value == 'x' ? clamp(Math.round(+$('sec').value) || 30, 10, 120) : +$('dur').value, travel = () => dur() - IN - OUT;
const tripF = tm => { const u = clamp((tm - IN) / travel(), 0, 1), e = .04; return u < e ? u * u / (2 * e) / (1 - e) : u > 1 - e ? 1 - (1 - u) ** 2 / (2 * e) / (1 - e) : (u - e / 2) / (1 - e); };
function setup() {
  const [W, H] = $('size').value.split('x').map(Number); if (cv.width != W || cv.height != H) { cv.width = W; cv.height = H; }
  const s = Math.min(W, H) / 1080, side = W > H; T.s = s;
  T.pad = side ? [225 * s, 100 * s, 390 * s, 100 * s] : W == H ? [240 * s, 90 * s, 400 * s, 90 * s] : [390 * s, 100 * s, 650 * s, 100 * s];
  const [pt, pr, pb, pl] = T.pad, fw = W - pl - pr, fh = H - pt - pb, z = +$('cam').value;
  const kmU = 40075 / S0 * Math.cos(at(.5).lat * rad); // ek unit mein km
  const fit = (a, b, c, d, min) => { const w = Math.max(c - a, min), h = Math.max(d - b, min); return [(a + c) / 2, (b + d) / 2, Math.log(Math.min(fw / w, fh / h))]; };
  T.over = fit(...T.b, 1 / kmU);
  const n = 300, raw = [], P = T.P;
  for (let i = 0; i <= n; i++) {
    const f = i / n, c = at(f), a = at(f - .045 * z), b = at(f + .06 * z); let B = [c.x, c.y, c.x, c.y];
    const step = Math.max(1, Math.floor((b.i - a.i) / 60)); for (let j = a.i; j <= b.i; j += step) B = [Math.min(B[0], P[j].x), Math.min(B[1], P[j].y), Math.max(B[2], P[j].x), Math.max(B[3], P[j].y)];
    const v = fit(...B, clamp(T.km * .035 * z, 1.2, 60) / kmU); raw.push([c.x * .55 + v[0] * .45, c.y * .55 + v[1] * .45, Math.max(v[2], T.over[2])]);
  }
  const q = Math.max(4, Math.round(n / travel() * 1.1)); let A = raw;
  for (let pass = 0; pass < 2; pass++) A = A.map((_, i) => { const o = [0, 0, 0]; let c = 0; for (let j = Math.max(0, i - q); j <= Math.min(n, i + q); j++, c++) for (let k = 0; k < 3; k++) o[k] += A[j][k]; return o.map(v => v / c); });
  T.camK = A;
  let step = +$('step').value; if (!step) step = [.5, 1, 2, 5, 10, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000].find(k => T.km / k <= 14) || 10000; while (T.km / step > 3000) step *= 10;
  T.step = step; T.marks = []; for (let k = step; k < T.km; k += step) T.marks.push({ k, ...atKm(k) });
  const on = facts.filter(f => f.on && f.s.trim()).sort((a, b) => a.km - b.km), end = IN + travel(), show = clamp((travel() - .5) / Math.max(1, on.length), 1.7, 3.8);
  let free = IN + .3; T.sched = []; on.forEach(f => { let lo = 0, hi = 1; const want = atKm(f.km).f; for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; tripF(IN + m * travel()) < want ? lo = m : hi = m; } const a = Math.max(free, IN + lo * travel()); T.sched.push({ a, s: f.s }); free = a + show; });
  // ant mein jagah kam ho to pehle khisakao
  let lim = end + .2; for (let i = T.sched.length - 1; i >= 0; i--) { const f = T.sched[i]; f.b = Math.min(f.a + show, lim); if (f.b - f.a < show) f.a = Math.max(IN + .1, f.b - show); lim = f.a; }
  T.sched = T.sched.filter(f => f.b - f.a > .9); T.hidden = on.length - T.sched.length;
}
function camera(tm) {
  const f = tripF(tm) * (T.camK.length - 1), i = Math.min(T.camK.length - 2, Math.floor(f)), u = f - i, c = T.camK[i].map((v, k) => v + (T.camK[i + 1][k] - v) * u), o = T.over;
  const g = tm < IN ? 1 - ease(clamp((tm - .5) / (IN - .5), 0, 1)) : tm > dur() - OUT ? ease(clamp((tm - dur() + OUT) / 1.4, 0, 1)) : 0;
  if (!g) return [c[0], c[1], Math.exp(c[2])];
  const k = c[2] + (o[2] - c[2]) * g, e = Math.exp(k), a = Math.exp(c[2]), b = Math.exp(o[2]), h = Math.abs(a - b) < b * .01 ? g : (1 / e - 1 / a) / (1 / b - 1 / a);
  return [c[0] + (o[0] - c[0]) * h, c[1] + (o[1] - c[1]) * h, e];
}

/* ---------- frame ---------- */
const B = document.body.dataset, SITE = B.site || '', SHOP = B.name || '', logo = new Image(); let wm = true, logoOk = false;
/** Website ka link aur dukaan ka naam: neeli patti me baayein taraf chalta hua (scroll) */
function ticker(g, tm, y, h) {
  const W = cv.width, s = T.s, px = Math.min(32 * s, h * .62), parts = [SITE, SHOP].filter(Boolean);
  g.save(); g.fillStyle = '#0b2a86'; g.fillRect(0, y, W, h); g.beginPath(); g.rect(0, y, W, h); g.clip(); g.font = `800 ${px}px ${FONT}`; g.textAlign = 'left'; g.textBaseline = 'middle';
  const gap = 74 * s, ws = parts.map(p => g.measureText(p).width + gap), unit = ws.reduce((a, b) => a + b, 0);
  for (let x = -((tm * 130 * s) % unit); x < W; x += unit) { let q = x; parts.forEach((p, i) => { g.fillStyle = i ? '#fff' : '#ffc400'; g.fillText(p, q, y + h / 2 + 2 * s); g.fillStyle = '#7d97ff'; g.beginPath(); g.arc(q + ws[i] - gap / 2, y + h / 2, 5 * s, 0, 7); g.fill(); q += ws[i]; }); }
  g.restore();
}
/** Website ka logo: upar daayein kone me, poore video me */
function drawLogo(g, W, H) {
  const s = T.s, d = (W > H ? 150 : W == H ? 150 : 170) * s, x = W - d - 34 * s, y = (H > W ? 290 : 28) * s;
  g.save(); g.fillStyle = '#0003'; g.beginPath(); g.arc(x + d / 2 + 2 * s, y + d / 2 + 5 * s, d / 2 + 5 * s, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + d / 2, y + d / 2, d / 2 + 5 * s, 0, 7); g.fill();
  g.beginPath(); g.arc(x + d / 2, y + d / 2, d / 2, 0, 7); g.clip();
  if (logoOk) g.drawImage(logo, x, y, d, d); else { g.fillStyle = '#1e4fd8'; g.fillRect(x, y, d, d); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; const i = SHOP.split(/\s+/).map(q => q[0]).join('').slice(0, 3).toUpperCase(); fitText(g, i, d * .7, d * .42); g.fillText(i, x + d / 2, y + d / 2); }
  g.restore();
}
const FONT = 'Mukta, "Noto Sans", sans-serif';
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const fitText = (g, s, w, px, wt = 800) => { g.font = `${wt} ${px}px ${FONT}`; const m = g.measureText(s).width; if (m > w) g.font = `${wt} ${px * w / m}px ${FONT}`; };
function wrap(g, s, w) { const o = []; let l = ''; for (const x of s.split(/\s+/)) { const n = l ? l + ' ' + x : x; if (g.measureText(n).width > w && l) { o.push(l); l = x; } else l = n; } if (l) o.push(l); return o; }
function vehicle(g, x, y, a, m, s, C) {
  g.save(); g.translate(x, y); g.fillStyle = '#0003'; g.beginPath(); g.arc(5 * s, 8 * s, 46 * s, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 46 * s, 0, 7); g.fill(); g.lineWidth = 7 * s; g.strokeStyle = C.route; g.stroke();
  if (m != 'walk') g.rotate(a); g.scale(s, s); const dark = '#191917', body = '#d81f26';
  if (m == 'plane') { g.fillStyle = '#0b4f8a'; g.beginPath(); g.moveTo(34, 0); g.quadraticCurveTo(28, -6, 12, -5); g.lineTo(-6, -31); g.lineTo(-14, -31); g.lineTo(-5, -5); g.lineTo(-20, -4); g.lineTo(-28, -13); g.lineTo(-33, -13); g.lineTo(-29, 0); g.lineTo(-33, 13); g.lineTo(-28, 13); g.lineTo(-20, 4); g.lineTo(-5, 5); g.lineTo(-14, 31); g.lineTo(-6, 31); g.lineTo(12, 5); g.quadraticCurveTo(28, 6, 34, 0); g.fill(); }
  else if (m == 'walk') { g.strokeStyle = dark; g.lineWidth = 7; g.lineCap = g.lineJoin = 'round'; g.fillStyle = dark; g.beginPath(); g.arc(3, -25, 7, 0, 7); g.fill(); g.beginPath(); g.moveTo(1, -12); g.lineTo(-2, 6); g.lineTo(9, 15); g.lineTo(11, 29); g.moveTo(-2, 6); g.lineTo(-6, 17); g.lineTo(-15, 28); g.moveTo(1, -11); g.lineTo(13, -1); g.moveTo(1, -11); g.lineTo(-12, -2); g.stroke(); }
  else if (m == 'bike') { g.fillStyle = dark; rr(g, 15, -4, 19, 8, 4); g.fill(); rr(g, -34, -4, 19, 8, 4); g.fill(); g.fillStyle = body; rr(g, -20, -8, 40, 16, 8); g.fill(); g.strokeStyle = dark; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(12, -17); g.lineTo(17, 0); g.lineTo(12, 17); g.stroke(); g.fillStyle = '#ffcf0a'; g.beginPath(); g.arc(-3, 0, 10, 0, 7); g.fill(); }
  else { const L = m == 'car' ? 29 : 35, w = m == 'car' ? 16 : 13; g.fillStyle = m == 'train' ? '#0b4f8a' : m == 'bus' ? '#00693e' : body; rr(g, -L, -w, 2 * L, 2 * w, m == 'train' ? [4, 13, 13, 4] : 8); g.fill(); g.fillStyle = '#d6ecf5'; if (m == 'car') { rr(g, 6, -12, 9, 24, 4); g.fill(); rr(g, -20, -11, 6, 22, 3); g.fill(); g.fillStyle = '#0002'; rr(g, -13, -12, 18, 24, 3); g.fill(); } else { rr(g, L - 13, -10, 7, 20, 3); g.fill(); g.fillStyle = '#fff9'; for (let i = 0; i < 4; i++) g.fillRect(-L + 7 + i * 12, -7, 7, 14); } }
  g.restore();
}
function stone(g, x, y, w, h, top, num, unit) {
  const r = w / 2 * .92; g.save(); g.fillStyle = '#0003'; g.beginPath(); g.ellipse(x + w / 2 + 6, y + h, w * .62, h * .05, 0, 0, 7); g.fill();
  const path = () => { g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + r); g.bezierCurveTo(x, y + r * .25, x + w * .22, y, x + w / 2, y); g.bezierCurveTo(x + w * .78, y, x + w, y + r * .25, x + w, y + r); g.lineTo(x + w, y + h); g.closePath(); };
  path(); g.fillStyle = '#fffdf4'; g.fill(); g.save(); path(); g.clip(); g.fillStyle = '#ffcf0a'; g.fillRect(x, y, w, h * .42); g.fillStyle = '#0000000f'; g.fillRect(x + w * .93, y, w * .07, h); g.restore();
  g.strokeStyle = '#191917'; g.lineWidth = Math.max(2, w * .016); path(); g.stroke(); g.fillStyle = '#191917'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (top) { fitText(g, top, w * .74, h * .13); g.fillText(top, x + w / 2, y + h * .28); }
  fitText(g, num, w * .86, h * .33); g.fillText(num, x + w / 2, y + h * (unit ? .63 : .72)); if (unit) { g.font = `800 ${h * .12}px ${FONT}`; g.fillText(unit, x + w / 2, y + h * .86); }
  g.restore();
}
function draw(g, tm) {
  const W = cv.width, H = cv.height, s = T.s, C = LOOK[$('look').value], [cx, cy, k] = camera(tm), [pt, pr, pb, pl] = T.pad, ox = pl + (W - pl - pr) / 2, oy = pt + (H - pt - pb) / 2;
  const X = x => (x - cx) * k + ox, Y = y => (y - cy) * k + oy, V = [cx - ox / k, cy - oy / k, cx + (W - ox) / k, cy + (H - oy) / k], f = tripF(tm), now = at(f), side = W > H;
  const asia = V[0] > BOX[0] && V[1] > BOX[1] && V[2] < BOX[2] && V[3] < BOX[3], hit = b => b[0] < V[2] && b[2] > V[0] && b[1] < V[3] && b[3] > V[1], L = { land: [], lake: [], river: [], state: [], road: [] };
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = C.sea; g.fillRect(0, 0, W, H); g.save(); g.setTransform(k, 0, 0, k, ox - cx * k, oy - cy * k); g.lineJoin = g.lineCap = 'round';
  for (const l of layers) if (hit(l.b)) { if (l.k == 'world' || l.k == 'asia') { if ((l.k == 'asia') == asia) L.land.push(l); } else L[l.k].push(l); }
  g.fillStyle = C.land; g.strokeStyle = C.border; g.lineWidth = 3 * s / k; for (const l of L.land) g.fill(l.p); for (const l of L.land) g.stroke(l.p);
  g.fillStyle = C.sea; for (const l of L.lake) g.fill(l.p);
  g.strokeStyle = C.river; g.lineWidth = 3.5 * s / k; if (k > 12 * s) for (const l of L.river) g.stroke(l.p);
  g.strokeStyle = C.state; g.lineWidth = 2.5 * s / k; g.setLineDash([12 * s / k, 7 * s / k]); for (const l of L.state) g.stroke(l.p); g.setLineDash([]);
  if (k > 14 * s) { const w = clamp(k / 14, 2, 9) * s; for (const [c, e] of [[C.edge, 3 * s], [C.road, 0]]) { g.strokeStyle = c; for (const l of L.road) { g.lineWidth = (w * (l.big ? 1.3 : .8) + e) / k; g.stroke(l.p); } } }
  g.restore(); g.save(); g.lineJoin = g.lineCap = 'round';
  // rasta
  const P = T.P, line = (a, b, end) => { g.beginPath(); let px = 1e9, py = 1e9; for (let i = a; i <= b; i++) { const x = X(P[i].x), y = Y(P[i].y); if (i == a) g.moveTo(x, y); else if (Math.abs(x - px) + Math.abs(y - py) > 1.5 || i == b) g.lineTo(x, y); else continue; px = x; py = y; } if (end) g.lineTo(X(now.x), Y(now.y)); g.stroke(); };
  g.strokeStyle = C.ahead; g.lineWidth = 9 * s; g.setLineDash([2 * s, 20 * s]); line(now.i, P.length - 1); g.setLineDash([]);
  g.strokeStyle = C.halo; g.lineWidth = 21 * s; line(0, now.i, 1); g.strokeStyle = C.route; g.lineWidth = 13 * s; line(0, now.i, 1);
  // shehar ke naam
  const used = [[0, 0, W, (side ? 165 : W == H ? 185 : 300) * s], [0, H - pb * (side ? .92 : .9), W, H], [X(now.x) - 60 * s, Y(now.y) - 60 * s, X(now.x) + 60 * s, Y(now.y) + 60 * s]], outro = clamp((tm - dur() + OUT - .7) / .6, 0, 1); let n = 0;
  const ms = T.marks, gap = 118 * s, put = [];
  for (let i = ms.length - 1; i >= 0; i--) { const m = ms[i]; if (m.f > f) continue; const x = X(m.x), y = Y(m.y); if (x < -80 || x > W + 80 || y < 0 || y > H + 90 || put.some(q => Math.abs(q[1] - x) < 84 * s && Math.abs(q[2] - y) < 100 * s || Math.hypot(q[1] - x, q[2] - y) < gap)) continue; put.push([m, x, y]); used.push([x - 40 * s, y - 94 * s, x + 40 * s, y]); }
  if (wm) used.push([W - 215 * s, (H > W ? 280 : 20) * s, W, (H > W ? 480 : 195) * s]);
  g.textBaseline = 'middle'; g.textAlign = 'left';
  // Safar ki apni jagahon ke naam hamesha: daayein, baayein, upar ya neeche jahan khaali ho
  const own = [];
  for (const q of stops) {
    const x = X(mx(q.lon)), y = Y(my(q.lat)); if (x < 10 || x > W - 10 || y < used[0][3] || y > used[1][1] || own.some(o => Math.hypot(o[0] - x, o[1] - y) < 30 * s)) continue; own.push([x, y]);
    const px = 36 * s; g.font = `800 ${px}px ${FONT}`; const w = g.measureText(q.n).width; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 14 * s, 0, 7); g.fill(); g.fillStyle = C.route; g.beginPath(); g.arc(x, y, 9 * s, 0, 7); g.fill();
const mid = clamp(x - w / 2, 16 * s, W - 16 * s - w);
    for (const [tx, ty] of [[x + 22 * s, y], [x - 22 * s - w, y], [mid, y + 40 * s], [mid, y - 40 * s], [x + 66 * s, y], [x - 66 * s - w, y], [mid, y + 84 * s], [mid, y - 84 * s], [mid, y - 122 * s]]) {
      const b = [tx - 6 * s, ty - px * .6, tx + w + 6 * s, ty + px * .6]; if (b[0] < 8 || b[2] > W - 8 || used.some(u => b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1])) continue;
      used.push(b); g.lineWidth = 8 * s; g.strokeStyle = C.halo; g.strokeText(q.n, tx, ty); g.fillStyle = C.text; g.fillText(q.n, tx, ty); break;
    }
  }
  for (const c of cities) {
    if (n >= 13) break; if (c.x < V[0] || c.x > V[2] || c.y < V[1] || c.y > V[3]) continue; if (c.p < (k > 150 ? 0 : k > 50 ? 15000 : 90000)) break;
    const big = c.p > 9e5, px = (big ? 36 : 29) * s, x = X(c.x), y = Y(c.y); if (stops.some(q => q.n == c.n) || own.some(o => Math.hypot(o[0] - x, o[1] - y) < 34 * s)) continue; g.font = `${big ? 800 : 600} ${px}px ${FONT}`; const w = g.measureText(c.n).width, b = [x - 10 * s, y - px * .6, x + w + 18 * s, y + px * .6];
    if (b[0] < 8 || b[2] > W - 8 || used.some(u => b[0] < u[2] + 14 * s && b[2] > u[0] - 14 * s && b[1] < u[3] + 8 * s && b[3] > u[1] - 8 * s)) continue;
    used.push(b); n++; g.fillStyle = C.halo; g.beginPath(); g.arc(x, y, 9 * s, 0, 7); g.fill(); g.fillStyle = C.text; g.beginPath(); g.arc(x, y, 6 * s, 0, 7); g.fill(); g.lineWidth = 7 * s; g.strokeStyle = C.halo; g.strokeText(c.n, x + 15 * s, y); g.fillText(c.n, x + 15 * s, y);
  }
  // raste ke km patthar
  for (const [m, x, y] of put) { const a = clamp((f - m.f) * travel() / .35, 0, 1), z = s * (a < 1 ? a * (1.6 - .6 * a) : 1); if (z > .05) stone(g, x - 38 * z, y - 92 * z, 76 * z, 88 * z, '', m.k < 1 ? '.5' : nf(m.k), ''); }
  if (tm >= .3) { const b = at(f + .004), a0 = at(f - .002), an = Math.atan2(b.y - a0.y, b.x - a0.x); vehicle(g, X(now.x), Y(now.y), an, $('veh').value || now.m || 'car', s * 1.1, C); }
  g.restore();
  // upar title
  const th = side ? 96 * s : W == H ? 112 * s : 150 * s, ty = side || W == H ? 28 * s : 100 * s, title = $('title').value.trim(), date = now.t ? dshow(now.t) : '';
  g.save(); g.textBaseline = 'middle'; g.textAlign = 'center';
  if (title || date) { const inn = ease(clamp(tm / .5, 0, 1)); g.globalAlpha = inn; g.font = `800 ${th * .5}px ${FONT}`; const tw = Math.min(W - (wm && W >= H ? 520 : 220) * s, Math.max(title ? g.measureText(title).width : 0, 300 * s)), bw = tw + 90 * s, bh = title && date ? th * 1.28 : th * .9; rr(g, (W - bw) / 2, ty, bw, bh, 16 * s); g.fillStyle = '#ffcf0a'; g.fill(); g.lineWidth = 4 * s; g.strokeStyle = '#191917'; rr(g, (W - bw) / 2 + 9 * s, ty + 9 * s, bw - 18 * s, bh - 18 * s, 10 * s); g.stroke(); g.fillStyle = '#191917'; if (title) { fitText(g, title, tw, th * .5); g.fillText(title, W / 2, ty + th * .49); } if (date) { g.font = `600 ${th * .29}px ${FONT}`; g.fillText(date, W / 2, title ? ty + th * .94 : ty + bh / 2 + 2 * s); } }
  g.globalAlpha = 1;
  // neeche: sadak, patthar, fact board
  const by = wm ? 'x' : $('by').value.trim(), base = H - ((side ? 74 : W == H ? 78 : 250) + (by && H <= W ? 34 : 0)) * s, rh = 54 * s, sw = (side ? 230 : W == H ? 240 : 310) * s, sh = sw * 1.08, sx = 56 * s, hud = 1 - outro;
  if (hud > 0) {
    g.globalAlpha = hud; g.fillStyle = '#2c2c2a'; g.fillRect(0, base, W, rh); g.fillStyle = '#fffdf4'; g.fillRect(0, base + 5 * s, W, 3 * s); g.fillRect(0, base + rh - 8 * s, W, 3 * s);
    for (let x = 0; x < W; x += 60 * s) { g.fillStyle = x < W * f ? '#ffcf0a' : '#8a8a84'; g.fillRect(x, base + rh / 2 - 4 * s, 34 * s, 8 * s); }
    const key = T.keys[Math.round(f * (T.keys.length - 1))]; stone(g, sx, base - sh + 6 * s, sw, sh, key.n || 'Safar', T.km < 20 ? now.d.toFixed(1) : nf(now.d), 'KM');
    const F = T.sched.find(q => tm >= q.a && tm < q.b);
    if (F) {
      const a = ease(clamp(Math.min((tm - F.a) / .3, (F.b - tm) / .22), 0, 1)), bx = sx + sw + 36 * s, bw = W - bx - 50 * s, px = (side ? 46 : 47) * s; g.globalAlpha = hud * a; g.font = `600 ${px}px ${FONT}`; const ls = wrap(g, F.s, bw - 72 * s), lh = px * 1.24, bh = ls.length * lh + 56 * s, by = base - Math.max(36 * s, (sh - bh) / 2) - bh + (1 - a) * 26 * s;
      g.fillStyle = '#6b6b66'; g.fillRect(bx + bw * .16, by + bh - 4, 14 * s, base - by - bh + 4); g.fillRect(bx + bw * .8, by + bh - 4, 14 * s, base - by - bh + 4);
      rr(g, bx, by, bw, bh, 18 * s); g.fillStyle = '#00693e'; g.fill(); rr(g, bx + 9 * s, by + 9 * s, bw - 18 * s, bh - 18 * s, 11 * s); g.lineWidth = 4 * s; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#fff'; g.textAlign = 'left'; ls.forEach((l, i) => g.fillText(l, bx + 36 * s, by + 28 * s + lh * (i + .53)));
    }
  }
  // banane wale ka naam: sadak ke neeche ki patti
  if (by && hud > 0) { const ch = 52 * s, cy2 = base + rh; g.globalAlpha = hud; const sh2 = H <= W ? H - cy2 : ch; if (wm) ticker(g, tm, cy2, sh2); else { g.fillStyle = '#0b2a86'; g.fillRect(0, cy2, W, sh2); g.fillStyle = '#fff'; g.textAlign = 'center'; fitText(g, by, W - 100 * s, 30 * s, 600); g.fillText(by, W / 2, cy2 + sh2 / 2 + 2 * s); } }
  // ant ka hisaab
  if (outro > 0) {
    const wide = W >= H, e = ease(outro), rows = [[T.nd > 1 && T.nd, 'din'], [T.cities, 'bade shehar'], [T.states.length, 'rajya']].filter(r => r[0]), h = (wide ? 300 : 520) * s, y = H - h * e; g.globalAlpha = 1; g.fillStyle = '#ffcf0a'; g.fillRect(0, y, W, h); g.fillStyle = '#191917'; g.fillRect(0, y, W, 8 * s); g.textAlign = 'center';
    const big = (T.km < 20 ? T.km.toFixed(1) : nf(T.km)) + ' km', cols = wide ? rows.length + 1.6 : rows.length;
    if (wide) { g.textAlign = 'left'; fitText(g, big, W * .46, 130 * s); g.fillText(big, 70 * s, y + h * .45); g.textAlign = 'center'; } else { fitText(g, big, W - 120 * s, 170 * s); g.fillText(big, W / 2, y + 135 * s); }
    if (wm) ticker(g, tm, y + h - 54 * s, 54 * s); else if (by) { g.fillStyle = '#0b2a86'; g.fillRect(0, y + h - 54 * s, W, 54 * s); g.fillStyle = '#fff'; g.textAlign = 'center'; fitText(g, by, W - 100 * s, 30 * s, 600); g.fillText(by, W / 2, y + h - 26 * s); g.fillStyle = '#191917'; }
    rows.forEach(([v, l], i) => { const x = wide ? W * (.6 + .36 * (i + .5) / rows.length) : W * (i + .5) / cols, q = wide ? y + h * .33 : y + 285 * s; g.font = `800 ${92 * s}px ${FONT}`; g.fillText(nf(v), x, q); g.font = `600 ${38 * s}px ${FONT}`; g.fillText(l, x, q + 70 * s); });
  }
  if (osm) { g.font = `600 ${20 * s}px ${FONT}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineWidth = 4 * s; g.strokeStyle = C.halo; g.fillStyle = C.text; g.globalAlpha = .85; g.strokeText('© OpenStreetMap', 20 * s, 24 * s); g.fillText('© OpenStreetMap', 20 * s, 24 * s); }
  g.restore(); if (wm) drawLogo(g, W, H);
}

/* ---------- chalana ---------- */
const mmss = v => Math.floor(v / 60) + ':' + String(Math.floor(v % 60)).padStart(2, '0');
const ui = () => { $('seek').value = t / dur() * 1000; $('clock').textContent = mmss(t) + ' / ' + mmss(dur()); };
let lastT = 0;
function loop(n) { if (!playing) return; t += Math.min(.1, (n - lastT) / 1000); lastT = n; if (t >= dur()) { t = dur(); playing = false; $('play').textContent = 'Phir se'; } draw(ctx, t); ui(); if (playing) requestAnimationFrame(loop); }
function play(on) { if (!T && on) return say(WAIT(), 1); if (!T || busy) return; playing = on; $('play').textContent = on ? 'Roko' : 'Chalao'; if (on) { if (t >= dur() - .05) t = 0; lastT = performance.now(); requestAnimationFrame(loop); } }
$('play').onclick = () => play(!playing);
$('seek').oninput = e => { if (!T || busy) return; play(false); t = e.target.value / 1000 * dur(); draw(ctx, t); ui(); };
const stat = () => { ui(); $('stat').textContent = `${sample ? 'Namoona safar, ' : ''}${T.km < 20 ? T.km.toFixed(1) : nf(T.km)} km, ${T.cities} bade shehar${T.states.length ? ', ' + T.states.join(', ') : ''}`; };
const say = (m, bad) => { $('msg').textContent = m; $('msg').className = bad ? 'bad' : ''; };
const drop = () => { if (blob?.paid && !blob.saved) { $('rmsg').textContent = 'Neeche wala video purani setting ka hai. Use save kijiye, ya naya banane ke liye “Video banao” dabaiye.'; return; } blob = null; $('save').hidden = $('out').hidden = true; $('rmsg').textContent = T?.hidden ? `${T.hidden} facts is lambai mein nahi aa rahe. Video lamba kijiye ya kuch facts band kijiye.` : ''; };

/* ---------- file aur tareekh ---------- */
let sums = {}, first = '', lastD = '';
async function open(file) {
  if (!file || busy) return; if (!cities.length) return say(WAIT(), 1); play(false); say('File padhi ja rahi hai…'); await new Promise(r => setTimeout(r, 40));
  try {
    const p = parse(await file.text()); if (p.length < 2) { say('Is file mein Timeline ke points nahi mile. Google Maps se “Export Timeline data” wali file kholiye.', 1); return; }
    built = $('route').value; all = p; stops = []; sample = false; sums = {}; roadC = {}; const timed = p[0].t != null;
    $('dates').hidden = !timed; $('dates').style.display = timed ? 'grid' : 'none'; const ti = $('title'); ti.value = 'Mera safar'; ownTitle = false;
    if (!timed) { gen++; rgoFree(); osm = false; srcTxt = 'File ke points jodkar.'; $('rbox').hidden = true; if (setTrip(p)) say('File khul gayi.'); return; }
    for (let i = 1; i < p.length; i++) { const k = dkey(p[i].t); sums[k] = (sums[k] || 0) + hav(p[i - 1].lat, p[i - 1].lon, p[i].lat, p[i].lon); }
    first = dkey(p[0].t); lastD = dkey(p[p.length - 1].t); for (const i of ['from', 'to']) { $(i).min = first; $(i).max = lastD; }
    const ks = Object.keys(sums), best = n => { let b = ['', -1]; for (const k of ks) { let v = 0; for (let i = 0; i < n; i++) v += sums[addDays(k, i)] || 0; if (v > b[1]) b = [k, v]; } return [b[0], addDays(b[0], n - 1)]; };
    const pre = [['Sabse lamba din', best(1)], ['Sabse lamba hafta', best(7)], ['Pichhle 30 din', [addDays(lastD, -29), lastD]], ['Poori Timeline', [first, lastD]]]; $('pre').textContent = '';
    pre.forEach(([n, r]) => { const b = document.createElement('button'); b.textContent = n; b.onclick = () => range(r[0], r[1], b); $('pre').append(b); });
    range(...pre[1][1], $('pre').children[1]);
  } catch (e) { console.error(e); say('Yeh file nahi khuli. Timeline.json, Records.json ya GPX file chuniye.', 1); }
}
let cut = new Set(), dateT = 0; const hm = tm => { const d = new Date(tm); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
async function range(a, b, btn, road, ta = '', tb = '') {
  clearTimeout(dateT); dateI = ''; if (busy) return false; play(false); gen++; $('rgo').disabled = false; $('rgo').textContent = RGO; picked = [a, b, btn, ta, tb]; if (a < first) a = first; if (b > lastD) b = lastD; $('from').value = a; $('to').value = b; $('tfrom').value = ta; $('tto').value = tb; for (const c of $('pre').children) c.setAttribute('aria-pressed', c === btn);
  const p = all.filter(q => { const k = dkey(q.t); return k >= a && k <= b && (!ta || k > a || hm(q.t) >= ta) && (!tb || k < b || hm(q.t) <= tb); }); if (p.length < 2) return setTrip(p);
  // Chuna hua samay kisi gaadi wale hisse ke beech se kate to Google ka poore hisse wala km us par nahi lagta
  cut = new Set(); const i0 = all.indexOf(p[0]), i1 = all.indexOf(p[p.length - 1]); if (all[i0 - 1] && all[i0 - 1].ai === p[0].ai) cut.add(p[0].ai); if (all[i1 + 1] && all[i1 + 1].ai === all[i1].ai) cut.add(all[i1].ai);
  // Samay do points ke beech pade to wahan ka anuman wala point jodo, taaki siron ka km na chhoote
  const edge = (u, v, d, h) => { const m = +new Date(`${d}T${h}`); if (!u || !v || u.ai !== v.ai || !(m > u.t && m < v.t) || v.t - u.t > 72e5) return null; const f = (m - u.t) / (v.t - u.t); return { ...v, t: m, lat: u.lat + (v.lat - u.lat) * f, lon: u.lon + (v.lon - u.lon) * f }; };
  const e0 = ta && edge(all[i0 - 1], all[i0], a, ta), e1 = tb && edge(all[i1], all[i1 + 1], b, tb); if (e0) p.unshift(e0); if (e1) p.push(e1);
  $('rbox').hidden = !B.road; $('rgo').disabled = !!road; const x = await exact(p, road, (i, n) => { say(`Road ka rasta nikal rahe hain: ${i} / ${n}`); $('rgo').textContent = `Nikal rahe hain: ${i} / ${n}`; }); if (x) { $('rgo').disabled = false; $('rgo').textContent = RGO; }
  if (!x || !setTrip(x)) return false;
  say(road && !osm ? 'Is safar mein road ka rasta nahi mila, isliye km file se hi liya gaya hai.' : `${dshow(p[0].t)}${ta ? ', ' + ta : ''} se ${dshow(p[p.length - 1].t)}${tb ? ', ' + tb : ''} tak ka safar chuna gaya.`); return true;
}
const RGO = 'Asli road se km nikalo', rgoFree = () => { $('rgo').disabled = false; $('rgo').textContent = RGO; }; let picked = null, built = ''; // built: jis raste ka naam likha tha aur lag chuka hai
$('rgo').onclick = () => picked && range(picked[0], picked[1], picked[2], true, picked[3], picked[4]);
let kmOk = false;
$('tkm').onchange = () => { const v = +$('tkm').value; if (!T || busy || !rawTrip) return; if (!kmOk) { $('tkm').value = Math.round(T.km * 10) / 10; return; } const auto = T.km / mul; if (!(v > 0) || v > auto * 5 || v < auto / 5) { $('tkm').value = Math.round(T.km * 10) / 10; return say('Yeh number sahi nahi laga.', 1); } setTrip(rawTrip, v / auto); };
function openKm(o) {
  if (kmOk) return; kmOk = true; $('tkm').readOnly = false; $('tkm').tabIndex = 0; const b = document.createElement('button'); b.textContent = o.btn || '↺'; b.onclick = () => { if (T && !busy) setTrip(rawTrip); }; $('tkm').after(b); $('cbox').after($('kbox'));
}
// Likhte-likhte adhoori tareekh (saal 0002) par kuch na badle: rukne ke baad hi, aur galat ho to sirf batao
let dateI = ''; const dateGo = () => {
  const i = dateI; clearTimeout(dateT); dateI = ''; if (!i) return true;
  let a = $('from').value, b = $('to').value; const ta = $('tfrom').value, tb = $('tto').value; if (!a || !b) return say('Dono tareekh chuniye.', 1), false; if (busy) return false;
  if ([a, b].some(q => q < first || q > lastD)) return say(`Is file mein ${dshow(first + 'T12:00')} se ${dshow(lastD + 'T12:00')} tak ka safar hai. Isi beech ki tareekh chuniye.`, 1), false;
  if (a > b) i == 'from' ? b = a : a = b;
  if (a == b && ta && tb && ta >= tb) return say('Ek hi din mein “Kitne baje se” ka samay “Kitne baje tak” se pehle hona chahiye.', 1), false;
  return range(a, b, null, false, ta, tb);
};
for (const i of ['from', 'to', 'tfrom', 'tto']) $(i).onchange = () => { clearTimeout(dateT); dateI = i; dateT = setTimeout(dateGo, 700); };
$('file').onchange = e => { open(e.target.files[0]); e.target.value = ''; };
for (const [e, on] of [['dragover', 1], ['dragleave', 0], ['drop', 0]]) $('drop').addEventListener(e, v => { v.preventDefault(); $('drop').classList.toggle('on', !!on); if (e == 'drop') open(v.dataTransfer.files[0]); });
let ownTitle = false; $('title').addEventListener('input', () => { ownTitle = true; }); $('route').addEventListener('input', () => { ownTitle = false; }); // khud likha title rasta lagne par na badle
async function manual(isSample) {
  if (busy) return; if (!cities.length) return say(WAIT(), 1); play(false); const my = ++gen, routeNow = $('route').value; rgoFree(); $('mk').disabled = true; let r; try { r = await byNames($('route').value, !isSample); } finally { $('mk').disabled = false; } if (my != gen) return; if (r.err) return say(r.err, 1);
  built = routeNow;
  $('rbox').hidden = true;
  sample = !!isSample; all = null; stops = r.got; $('dates').hidden = true; $('dates').style.display = 'none';
  if (!isSample && !ownTitle) { const a = r.got[0], z = r.got[r.got.length - 1], far = r.got.reduce((q, c) => hav(a.lat, a.lon, c.lat, c.lon) > hav(a.lat, a.lon, q.lat, q.lon) ? c : q, a); $('title').value = (hav(a.lat, a.lon, z.lat, z.lon) < 2 ? `${a.n} se ${far.n} aur wapas` : `${a.n} se ${z.n}`).slice(0, 40); }
  if (!setTrip(r.pts)) return;
  say(isSample ? '' : (r.straight ? `Rasta taiyar. ${r.straight} hisse mein road nahi mili, wahan seedhi line hai.` : 'Rasta taiyar.') + (r.fly ? ' Door ka hissa hawai jahaz se dikhaya hai.' : '') + ' Ab neeche “Video banao” dabaiye.'); return true;
}
$('mk').onclick = async () => { if (loadBad) return start(window.__s0); await manual(); keep(); }; $('route').onkeydown = e => { if (e.key == 'Enter') $('mk').click(); };
const secUi = () => { $('secl').hidden = $('dur').value != 'x'; };
$('dur').addEventListener('change', () => { secUi(); if ($('dur').value == 'x') $('sec').focus({ preventScroll: true }); }); $('sec').addEventListener('change', () => { $('sec').value = dur(); });
for (const i of ['size', 'dur', 'sec', 'look', 'step', 'veh', 'cam', 'title', 'by']) $(i).addEventListener(i == 'title' || i == 'by' ? 'input' : 'change', () => { if (!T || busy) return; const f = t; setup(); t = Math.min(f, dur()); drop(); draw(ctx, t); ui(); });
$('addf').onclick = () => { if (!T) return; facts.push({ km: Math.round(at(tripF(t)).d * 10) / 10, s: 'Yahan apna fact likhiye', on: true }); showFacts(); edited(); const q = $('facts').lastElementChild.querySelector('.t'); q.focus(); q.select(); };
$('resf').onclick = () => { if (T) { mkFacts(); edited(); } };

/* ---------- bina watermark: dukaan ka code (ginti bot ke paas hoti hai, yahan nahi) ---------- */
const hex = () => [...crypto.getRandomValues(new Uint8Array(16))].map(q => q.toString(16).padStart(2, '0')).join('');
const mem = {}, ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k) ?? mem[k]; v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} if (v === undefined) return mem[k]; mem[k] = v ?? undefined; };
const devId = () => { let v = ls('safarDev'); if (!v) ls('safarDev', v = hex()); return v; }, jobKey = c => 'safarJob:' + c.toUpperCase().replace(/[^A-Z0-9]/g, '');
const WHYS = { khaali: 'pehle code daaliye. Code nahi hai to neeche ke number par call ya WhatsApp kijiye.', galat: 'yeh code sahi nahi hai.', khatam: 'is code ke saare video ban chuke hain.', band: 'yeh code dukaan ne band kar diya hai.', tareekh: 'is code ki aakhri tareekh nikal gayi.', doosra: 'yeh code kisi aur phone ya browser par chal chuka hai.', purana: 'yeh video pehle hi gina ja chuka hai. Dobara dabaiye.', dheere: 'bahut jaldi-jaldi koshish hui. Ek minute baad dabaiye.', net: 'dukaan ke computer se jawab nahi mila. Thodi der baad dabaiye ya WhatsApp kijiye.' }, WHY = w => WHYS[w] || WHYS.net;
let codeOk = false, sure = false, kinds = {}; // kinds: khaas code yaad, taaki video bhi usi ginti me bane
/** Poora WhatsApp message paste ho, chhote akshar ya khali jagah ho: usme se code nikalo */
const codeVal = () => { const v = $('code').value.toUpperCase().trim(), f = sep => v.match(RegExp('(?:^|[^A-Z0-9])([2-9A-HJ-NP-Z]{4})' + sep + '([2-9A-HJ-NP-Z]{4})(?![A-Z0-9])')), m = f('\\s*[-\u2010-\u2015]\\s*') || f('\\s*'); return m ? m[1] + '-' + m[2] : v; };
async function ask(a, c = codeVal(), k) { let o = await ask1(a, c, k); if (o.why == 'net') { await new Promise(r => setTimeout(r, 1500)); o = await ask1(a, c, k); } if (a == 'use' && o.why == 'purana') o = await ask1(a, c, k); return o; }
async function ask1(a, c, k) {
  if (!c) return { ok: false, why: 'khaali' };
  const key = jobKey(c); let j = ls(key); if (!j) { j = hex(); if (a == 'use') ls(key, j); }
  try {
    const w = await fetch(B.wjson + '?t=' + Date.now(), { cache: 'no-store', signal: AbortSignal.timeout(10000) }).then(r => r.ok ? r.json() : null), u = String(w?.u || '');
    if (!/^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/.test(u)) return { ok: false, why: 'net' };
    const r = await fetch(u + '/w/vcode', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ a, c, v: devId(), j, k }), credentials: 'omit', signal: AbortSignal.timeout(15000) });
    if (r.status == 429) return { ok: false, why: 'dheere' }; if (!r.ok) return { ok: false, why: 'net' };
    const o = await r.json(); if (o.why == 'purana') ls(key, null); return o;
  } catch { return { ok: false, why: 'net' }; }
}
/** Video poora bana: is video ki pehchaan band, agla video nayi ginti */
async function finish(c) { for (let i = 0; i < 4; i++) { const o = await ask('done', c); if (o.ok) { ls(jobKey(c), null); if (codeVal() == c) codeMsg(o); return; } await new Promise(r => setTimeout(r, 2500 * (i + 1))); } }
function codeMsg(o, using) {
  codeOk = !!o.ok; const m = $('cmsg'); m.className = o.ok ? '' : 'bad'; const last = using ? 'Yeh is code ka aakhri video hai.' : 'Is code ke saare video ban gaye.';
  m.textContent = !o.ok ? 'Nahi chala: ' + WHY(o.why) : o.kind ? `Code sahi hai. ${o.msg || ''} ${o.left ? `${o.max} mein se ${o.left} baar baaki.` : using ? 'Yeh is code ki aakhri baar hai.' : last}`
    : o.again ? 'Code sahi hai. Pichhla adhoora video dobara bana sakte hain, nayi ginti nahi hogi.' : o.left ? `Code sahi hai. ${o.max} mein se ${o.left} video baaki.` : last;
  if (!busy) wmMode();
}
/** Preview: code sahi ho tabhi bina logo; muft video me logo hamesha */
function wmMode() { const c = $('mcode').checked; $('cbox').hidden = !c; $('byrow').hidden = !c; const q = document.querySelector('#cbox .ask'); if (q) q.hidden = codeOk; wm = !(c && codeOk); if (T) { setup(); draw(ctx, t); } }
for (const i of ['mfree', 'mcode']) $(i).addEventListener('change', () => { if (busy) return; wmMode(); if (i == 'mcode') { $('code').focus({ preventScroll: true }); $('cbox').scrollIntoView({ block: 'center', behavior: 'smooth' }); } });
$('code').addEventListener('input', () => { codeOk = false; $('cmsg').textContent = ''; wmMode(); });
/** Khaas code ho to ginkar km bhi kholo; baaki code waise ka waisa */
async function special(c, o) { if (!o.ok || !o.kind) return o; const q = await ask('use', c, o.kind); if (q.ok) { kinds[c] = o.kind; openKm(q); } return q; }
$('chk').onclick = async () => {
  if (busy || $('chk').disabled) return; const c = codeVal(); if ($('code').value && $('code').value != c) $('code').value = c;
  $('chk').disabled = $('rec').disabled = true; $('cmsg').className = ''; $('cmsg').textContent = 'Jaancha ja raha hai…';
  try { let o = await ask('check', c); if (codeVal() == c) o = await special(c, o); if (codeVal() != c) $('cmsg').textContent = ''; else { codeMsg(o, !!o.kind); if (o.ok) { $('cmsg').textContent += ' Ab “Video banao” dabaiye.'; if (!blob) $('rmsg').textContent = ''; } } } finally { $('chk').disabled = $('rec').disabled = false; }
};
$('code').onkeydown = e => { if (e.key == 'Enter') { e.preventDefault(); $('chk').click(); } };
if (!B.wjson) { $('mcode').disabled = true; $('nocode').hidden = false; }

/* ---------- video banana ---------- */
let dl = null, noShare = false; (async () => {
  if (window.claude?.use) { try { dl = await window.claude.use('downloads'); } catch {} return; }
  // aam website: phone par share menu (Save Video), computer par seedha download
  dl = { save: async ({ filename, data }) => {
    const f = new File([data], filename, { type: data.type });
    if (!noShare && matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { noShare = true; if (e.name == 'AbortError') throw { code: 'declined' }; } }
    const a = document.createElement('a'), u = URL.createObjectURL(data); a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
  } };
})();
const lock = on => { busy = on; for (const e of document.querySelectorAll('.panel input,.panel select,.panel button,#facts input,#facts button,#play,#seek,#addf,#resf')) if (e.id != 'stop') e.disabled = on || (e.id == 'mcode' && !B.wjson); $('prog').hidden = !on; $('prog').style.display = on ? 'grid' : 'none'; };
async function pick(W, H, fps) {
  if (!window.VideoEncoder || !window.Mp4Muxer) return null;
  for (const [codec, mux] of [['avc1.640028', 'avc'], ['avc1.4d0028', 'avc'], ['avc1.42e028', 'avc'], ['vp09.00.40.08', 'vp9']]) { const c = { codec, width: W, height: H, bitrate: 9e6, framerate: fps }; try { if ((await VideoEncoder.isConfigSupported(c)).supported) return [c, mux]; } catch {} } return null;
}
async function fast(c, mux, fps, tick) {
  const M = window.Mp4Muxer, target = new M.ArrayBufferTarget(), m = new M.Muxer({ target, video: { codec: mux, width: cv.width, height: cv.height, frameRate: fps }, fastStart: 'in-memory' }); let err = null;
  const enc = new VideoEncoder({ output: (a, b) => m.addVideoChunk(a, b), error: e => err = e }); enc.configure(c); const N = Math.round(dur() * fps);
  try {
    for (let i = 0; i < N; i++) { if (err) throw err; if (cancel) return null; draw(ctx, i / fps); const f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) }); enc.encode(f, { keyFrame: i % (fps * 2) == 0 }); f.close(); while (enc.encodeQueueSize > 4 && !err) await new Promise(r => setTimeout(r, 4)); if (i % 3 == 0) { tick(i / N); await new Promise(r => setTimeout(r)); } }
    await enc.flush(); if (err) throw err; m.finalize(); return new Blob([target.buffer], { type: 'video/mp4' });
  } finally { if (enc.state != 'closed') enc.close(); }
}
function slow(fps, tick) {
  const type = ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(q => window.MediaRecorder?.isTypeSupported(q)); if (!type) throw Error('no recorder');
  return new Promise((ok, no) => { const st = cv.captureStream(fps), r = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: 9e6 }), ch = []; r.ondataavailable = e => e.data.size && ch.push(e.data); r.onerror = no; r.onstop = () => { st.getTracks().forEach(q => q.stop()); ok(cancel ? null : new Blob(ch, { type: type.split(';')[0] })); }; draw(ctx, 0); r.start(500); const a = performance.now(); const go = () => { const v = (performance.now() - a) / 1000; if (cancel || v >= dur()) return r.stop(); draw(ctx, v); tick(v / dur()); requestAnimationFrame(go); }; go(); });
}
let prep = false;
$('rec').onclick = async () => {
  if (busy || prep) return; if (!T) { $('rmsg').textContent = WAIT(); return; } play(false);
  if ($('mcode').checked && !codeVal()) { codeMsg({ ok: false, why: 'khaali' }); $('rmsg').textContent = 'Video nahi bana: ' + WHY('khaali'); $('code').focus(); return; }
  // Naya rasta / tareekh likha par lagaya nahi: pehle wahi lagao, warna purane raste ka video ban jata tha
  if (dateI || $('route').value != built || $('mk').disabled || $('rgo').disabled) {
    prep = true; $('rec').disabled = true; $('rmsg').textContent = 'Pehle rasta taiyar ho raha hai…'; let ok = true;
    try { while ($('mk').disabled || $('rgo').disabled) await new Promise(q => setTimeout(q, 200)); if (dateI) ok = await dateGo(); else if ($('route').value != built) { ok = await manual(); keep(); } } catch (e) { console.error(e); ok = false; } finally { prep = false; $('rec').disabled = false; }
    if (!ok) { $('rmsg').textContent = 'Video nahi bana: ' + ($('msg').textContent || 'rasta taiyar nahi hua.'); return; } $('rmsg').textContent = '';
  }
  if (blob?.paid && !blob.saved && !sure) { sure = true; $('rmsg').textContent = 'Bina watermark wala video abhi save nahi hua. Pehle use save kijiye. Naya banane ke liye button dobara dabaiye, purana hat jayega.'; return; }
  sure = false; blob = null; drop(); cancel = false; const paid = $('mcode').checked, code = codeVal(); lock(true);
  if (paid) {
    $('rmsg').textContent = 'Code jaancha ja raha hai…'; let j = await ask('use', code, kinds[code]);
    if (j.why == 'galat' && !kinds[code]) { const was = kmOk, q = await ask('check', code); if (!q.ok || q.kind) j = await special(code, q); if (j.ok && !was) { lock(false); codeMsg(j, true); $('rmsg').textContent = 'Kul km chaho to badaliye, phir “Video banao” dabaiye.'; return; } }
    if (!j.ok) { lock(false); codeMsg(j); $('rmsg').textContent = 'Video nahi bana: ' + WHY(j.why); return; } codeMsg(j, true);
  }
  wm = !paid; $('rmsg').textContent = 'Video ban raha hai. Yeh tab khula rakhiye.'; let awake = null; try { awake = await navigator.wakeLock?.request('screen'); } catch {} const fps = 30, tick = v => { $('bar').value = v; };
  try {
    const c = await pick(cv.width, cv.height, fps); let b;
    try { b = c ? await fast(c[0], c[1], fps, tick) : await slow(fps, tick); } catch (e) { if (!c) throw e; console.error(e); b = await slow(fps, tick); }
    if (!b) { $('rmsg').textContent = 'Video rok diya gaya.' + (paid ? ' Dobara banaiye, usi ginti mein banega. Nayi ginti nahi lagegi.' : ''); }
    else { blob = b; if (paid) { blob.paid = true; finish(code); } const v = $('out'); if (v.src) URL.revokeObjectURL(v.src); v.src = URL.createObjectURL(b); v.hidden = false; $('save').hidden = !dl; $('rmsg').textContent = `Video taiyar hai, ${(b.size / 1048576).toFixed(1)} MB.` + (paid ? ' Ise abhi save kar lijiye.' : '') + (dl ? '' : ' Yahan save button nahi chalta, page ko claude.ai mein kholiye.'); }
  } catch (e) { console.error(e); $('rmsg').textContent = 'Is browser mein video nahi ban paya. Naya Chrome ya Edge istemal kijiye.'; }
  awake?.release().catch(() => {}); lock(false); wmMode(); ui(); if (blob) $('save').scrollIntoView({ block: 'center', behavior: 'smooth' });
};
$('stop').onclick = () => { cancel = true; };
$('save').onclick = async () => {
  if (!blob || !dl) return; const n = ($('title').value.replace(/[^\p{L}\p{N} _-]/gu, '').trim() || 'safar') + (blob.type.includes('mp4') ? '.mp4' : '.webm');
  try { const b = blob; await dl.save({ filename: n, data: b }); b.saved = true; $('rmsg').textContent = 'Video save ho gaya. Phone mein Gallery ya Downloads dekhiye.'; } catch (e) { $('rmsg').textContent = e?.code == 'declined' ? 'Save nahi hua. “Video save karo” dobara dabaiye, is baar video seedha phone ke Downloads mein jayega.' : 'Yahan save nahi ho paya. Page ko computer ke browser mein kholkar dobara koshish kijiye.'; }
};

/* ---------- shuruaat, pasand yaad rakhna ---------- */
const IDS = ['route', 'title', 'size', 'dur', 'sec', 'look', 'step', 'veh', 'cam'], state = () => ({ v: Object.fromEntries(IDS.map(i => [i, $(i).value])), facts: all ? null : facts, sample });
const keep = () => { try { if (!all && T) localStorage.setItem('safar1', JSON.stringify(state())); } catch {} };
addEventListener('change', () => setTimeout(keep)); window.claude?.hot?.snapshot?.(state);
async function start(h) {
  loadBad = false; window.__s0 = h; say(''); $('stat').textContent = 'Map load ho raha hai…'; const again = $('mk').dataset.again; $('mk').dataset.again = 1; const soon = p => Promise.race([p, new Promise(q => setTimeout(q, 5000))]);
  let o = h?.v ? h : null; if (!o) try { o = JSON.parse(localStorage.getItem('safar1')); } catch {}
  if (again) o = { sample: $('route').value == $('route').defaultValue }; // dobara load: jo likha hai wahi rahe
  if (o?.v) for (const i of IDS) if (o.v[i] != null) { const old = $(i).value; $(i).value = o.v[i]; if (!$(i).value && i != 'title' && i != 'veh') $(i).value = old; }
  secUi(); try { await load(); } catch (e) { console.error(e); loadBad = true; $('stat').textContent = 'Map load nahi hua.'; say(WAIT(), 1); return; }
  if (B.logo) { try { logo.src = B.logo; logo.onload = () => { logoOk = true; if (T && !busy && !playing) draw(ctx, t); }; await soon(logo.decode()); } catch {} }
  try { await soon(Promise.all([600, 800].map(w => document.fonts.load(`${w} 40px Mukta`)))); } catch {}
  const ti = $('title').value; if (o?.sample === false) { const q = await byNames($('route').value, false); if (!q.err) { stops = q.got; setTrip(q.pts); } } // pehle turant mota rasta, phir asli road
  await manual(o ? o.sample !== false : true); if (!T) { $('route').value = 'Delhi, Agra, Jaipur, Udaipur, Ahmedabad, Mumbai'; await manual(true); } else if (o && (!again || ownTitle)) $('title').value = ti;
  if (Array.isArray(o?.facts)) { facts = o.facts.map(f => ({ km: +f.km || 0, s: String(f.s || ''), on: !!f.on })); showFacts(); edited(); }
  t = IN + travel() * .3; draw(ctx, t); ui();
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
}

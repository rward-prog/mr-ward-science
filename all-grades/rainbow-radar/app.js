(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const RAD = Math.PI / 180;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ------------------------------------------------------------------ *
   * Map projection: Albers equal-area conic (the standard US map look)
   * ------------------------------------------------------------------ */
  const P1 = 29.5 * RAD, P2 = 45.5 * RAD, L0 = -96 * RAD, F0 = 37.5 * RAD;
  const AN = (Math.sin(P1) + Math.sin(P2)) / 2;
  const AC = Math.cos(P1) ** 2 + 2 * AN * Math.sin(P1);
  const AR0 = Math.sqrt(AC - 2 * AN * Math.sin(F0)) / AN;
  function proj(lon, lat) {
    const r = Math.sqrt(AC - 2 * AN * Math.sin(lat * RAD)) / AN, t = AN * (lon * RAD - L0);
    return [r * Math.sin(t), AR0 - r * Math.cos(t)];
  }
  function unproj(x, y) {
    const r = Math.hypot(x, AR0 - y), v = (AC - (r * AN) ** 2) / (2 * AN);
    if (Math.abs(v) > 1) return null;
    return [(L0 + Math.atan2(x, AR0 - y) / AN) / RAD, Math.asin(v) / RAD];
  }

  const OUT = window.OUTLINE.outline.map(p => proj(p[0], p[1]));
  const LI = window.OUTLINE.longIsland.map(p => proj(p[0], p[1]));
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  OUT.concat(LI).forEach(p => {
    minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]);
    minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]);
  });
  const PAD = 0.012;
  minX -= PAD; maxX += PAD; minY -= PAD; maxY += PAD;

  /* ------------------------------------------------------------------ *
   * Cities: labels on the map (tier 1 always, tier 2 on wide screens)
   * and place names for the "best odds" callout.
   * ------------------------------------------------------------------ */
  const CITIES = [
    ['New York', 'NY', 40.71, -74.01, 1], ['Los Angeles', 'CA', 34.05, -118.24, 1], ['Chicago', 'IL', 41.88, -87.63, 1],
    ['Houston', 'TX', 29.76, -95.37, 1], ['Phoenix', 'AZ', 33.45, -112.07, 1], ['Seattle', 'WA', 47.61, -122.33, 1],
    ['Denver', 'CO', 39.74, -104.99, 1], ['Atlanta', 'GA', 33.75, -84.39, 1], ['Miami', 'FL', 25.76, -80.19, 1],
    ['Minneapolis', 'MN', 44.98, -93.27, 1], ['Dallas', 'TX', 32.78, -96.8, 1], ['San Francisco', 'CA', 37.77, -122.42, 1],
    ['Boston', 'MA', 42.36, -71.06, 1], ['Kansas City', 'MO', 39.1, -94.58, 1], ['Salt Lake City', 'UT', 40.76, -111.89, 1],
    ['New Orleans', 'LA', 29.95, -90.07, 1], ['Washington', 'DC', 38.91, -77.04, 1],
    ['Portland', 'OR', 45.52, -122.68, 2], ['Las Vegas', 'NV', 36.17, -115.14, 2], ['Billings', 'MT', 45.78, -108.5, 2],
    ['Omaha', 'NE', 41.26, -95.93, 2], ['Nashville', 'TN', 36.16, -86.78, 2], ['Detroit', 'MI', 42.33, -83.05, 2],
    ['Oklahoma City', 'OK', 35.47, -97.52, 2], ['Charlotte', 'NC', 35.23, -80.84, 2], ['San Diego', 'CA', 32.72, -117.16, 2],
    ['El Paso', 'TX', 31.76, -106.49, 2], ['Boise', 'ID', 43.62, -116.2, 2], ['St. Louis', 'MO', 38.63, -90.2, 2],
    ['Albuquerque', 'NM', 35.08, -106.65, 2], ['Fargo', 'ND', 46.88, -96.79, 2], ['Tampa', 'FL', 27.95, -82.46, 2],
    ['Philadelphia', 'PA', 39.95, -75.17, 0], ['Pittsburgh', 'PA', 40.44, -79.99, 0], ['Cleveland', 'OH', 41.5, -81.69, 0],
    ['Columbus', 'OH', 39.96, -83.0, 0], ['Indianapolis', 'IN', 39.77, -86.16, 0], ['Cincinnati', 'OH', 39.1, -84.51, 0],
    ['Louisville', 'KY', 38.25, -85.76, 0], ['Memphis', 'TN', 35.15, -90.05, 0], ['Birmingham', 'AL', 33.52, -86.8, 0],
    ['Jacksonville', 'FL', 30.33, -81.66, 0], ['Orlando', 'FL', 28.54, -81.38, 0], ['Raleigh', 'NC', 35.78, -78.64, 0],
    ['Richmond', 'VA', 37.54, -77.44, 0], ['Buffalo', 'NY', 42.89, -78.88, 0], ['Albany', 'NY', 42.65, -73.76, 0],
    ['Portland', 'ME', 43.66, -70.26, 0], ['Burlington', 'VT', 44.48, -73.21, 0], ['Milwaukee', 'WI', 43.04, -87.91, 0],
    ['Duluth', 'MN', 46.79, -92.1, 0], ['Des Moines', 'IA', 41.59, -93.62, 0], ['Sioux Falls', 'SD', 43.55, -96.73, 0],
    ['Rapid City', 'SD', 44.08, -103.23, 0], ['Bismarck', 'ND', 46.81, -100.78, 0], ['Cheyenne', 'WY', 41.14, -104.82, 0],
    ['Wichita', 'KS', 37.69, -97.34, 0], ['Tulsa', 'OK', 36.15, -95.99, 0], ['Little Rock', 'AR', 34.75, -92.29, 0],
    ['Jackson', 'MS', 32.3, -90.18, 0], ['Montgomery', 'AL', 32.38, -86.3, 0], ['Knoxville', 'TN', 35.96, -83.92, 0],
    ['Charleston', 'SC', 32.78, -79.93, 0], ['Charleston', 'WV', 38.35, -81.63, 0], ['Amarillo', 'TX', 35.22, -101.83, 0],
    ['Lubbock', 'TX', 33.58, -101.86, 0], ['San Antonio', 'TX', 29.42, -98.49, 0], ['Austin', 'TX', 30.27, -97.74, 0],
    ['Corpus Christi', 'TX', 27.8, -97.4, 0], ['Tucson', 'AZ', 32.22, -110.97, 0], ['Flagstaff', 'AZ', 35.2, -111.65, 0],
    ['Santa Fe', 'NM', 35.69, -105.94, 0], ['Grand Junction', 'CO', 39.06, -108.55, 0], ['Reno', 'NV', 39.53, -119.81, 0],
    ['Sacramento', 'CA', 38.58, -121.49, 0], ['Fresno', 'CA', 36.74, -119.79, 0], ['Eugene', 'OR', 44.05, -123.09, 0],
    ['Medford', 'OR', 42.33, -122.87, 0], ['Spokane', 'WA', 47.66, -117.43, 0], ['Missoula', 'MT', 46.87, -113.99, 0],
    ['Hartford', 'CT', 41.76, -72.69, 0], ['Green Bay', 'WI', 44.52, -88.02, 0]
  ];

  const STATE_ABBR = { alabama: 'AL', alaska: 'AK', arizona: 'AZ', arkansas: 'AR', california: 'CA', colorado: 'CO', connecticut: 'CT', delaware: 'DE', 'district of columbia': 'DC', florida: 'FL', georgia: 'GA', hawaii: 'HI', idaho: 'ID', illinois: 'IL', indiana: 'IN', iowa: 'IA', kansas: 'KS', kentucky: 'KY', louisiana: 'LA', maine: 'ME', maryland: 'MD', massachusetts: 'MA', michigan: 'MI', minnesota: 'MN', mississippi: 'MS', missouri: 'MO', montana: 'MT', nebraska: 'NE', nevada: 'NV', 'new hampshire': 'NH', 'new jersey': 'NJ', 'new mexico': 'NM', 'new york': 'NY', 'north carolina': 'NC', 'north dakota': 'ND', ohio: 'OH', oklahoma: 'OK', oregon: 'OR', pennsylvania: 'PA', 'rhode island': 'RI', 'south carolina': 'SC', 'south dakota': 'SD', tennessee: 'TN', texas: 'TX', utah: 'UT', vermont: 'VT', virginia: 'VA', washington: 'WA', 'west virginia': 'WV', wisconsin: 'WI', wyoming: 'WY' };

  /* ------------------------------------------------------------------ *
   * The physics-based estimate
   * ------------------------------------------------------------------ */
  function solar(ms) {
    const jd = ms / 86400000 + 2440587.5, T = (jd - 2451545) / 36525;
    const l0 = (280.46646 + T * (36000.76983 + 0.0003032 * T)) % 360;
    const M = 357.52911 + T * (35999.05029 - 0.0001537 * T), Mr = M * RAD;
    const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
    const Cs = (1.914602 - T * (0.004817 + 0.000014 * T)) * Math.sin(Mr) + (0.019993 - 0.000101 * T) * Math.sin(2 * Mr) + 0.000289 * Math.sin(3 * Mr);
    const om = 125.04 - 1934.136 * T;
    const lam = l0 + Cs - 0.00569 - 0.00478 * Math.sin(om * RAD);
    const eps = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60 + 0.00256 * Math.cos(om * RAD);
    const decl = Math.asin(Math.sin(eps * RAD) * Math.sin(lam * RAD));
    const y = Math.tan(eps * RAD / 2) ** 2, l0r = l0 * RAD;
    const eot = (4 / RAD) * (y * Math.sin(2 * l0r) - 2 * e * Math.sin(Mr) + 4 * e * y * Math.sin(Mr) * Math.cos(2 * l0r) - 0.5 * y * y * Math.sin(4 * l0r) - 1.25 * e * e * Math.sin(2 * Mr));
    const utcH = (ms % 86400000) / 3600000;
    const a = (15 * (utcH - 12) + eot / 4) * RAD;
    return { sinD: Math.sin(decl), cosD: Math.cos(decl), cosA: Math.cos(a), sinA: Math.sin(a) };
  }

  function sunScore(h) {
    if (h <= -0.5) return 0;
    if (h < 2.5) return (h + 0.5) / 3;
    if (h <= 15) return 1;
    if (h < 42) return 1 - (h - 15) / 27;
    return 0;
  }
  function rainScore(p) {
    const pe = Math.max(0, p - 0.02);              // ignore model noise
    return (1 - Math.exp(-pe / 0.2)) / (1 + (pe / 4) ** 2);
  }
  function cloudScore(c) {
    if (c <= 55) return 1;
    if (c >= 95) return 0;
    const x = 1 - (c - 55) / 40;
    return x * x * (3 - 2 * x);
  }
  function chanceOf(h, p, c) { return Math.min(95, 100 * sunScore(h) * rainScore(p) * cloudScore(c)); }

  /* ------------------------------------------------------------------ *
   * Colors
   * ------------------------------------------------------------------ */
  const STOPS = [[255, 45, 85], [255, 157, 46], [255, 225, 77], [59, 227, 122], [59, 183, 255], [154, 107, 255]];
  function rainbowRGB(t) {
    const x = clamp(t, 0, 1) * 5, i = Math.min(4, Math.floor(x)), f = x - i;
    return STOPS[i].map((v, k) => Math.round(v + (STOPS[i + 1][k] - v) * f));
  }
  const LUT = new Uint8ClampedArray(101 * 4);
  for (let c = 0; c <= 100; c++) {
    const rgb = rainbowRGB(c / 100);
    LUT[c * 4] = rgb[0]; LUT[c * 4 + 1] = rgb[1]; LUT[c * 4 + 2] = rgb[2];
    LUT[c * 4 + 3] = c === 0 ? 0 : Math.round(255 * (0.1 + 0.9 * Math.min(1, c / 30)));
  }

  /* ------------------------------------------------------------------ *
   * State
   * ------------------------------------------------------------------ */
  const wrap = $('mapwrap');
  const cBase = $('c-base'), cNight = $('c-night'), cGlow = $('c-glow'), cHeat = $('c-heat');
  const slider = $('slider');
  let W = 0, H = 0, DPR = 1, S = 1;
  let HW = 0, HH = 0;
  let D = null;           // weather data
  let T0 = 0;             // index of "now" in D.times
  let SEL = null;         // selected spot {lat, lon, label}
  let G = null;           // per-grid-point cached trig
  let PX = null;          // per-heat-pixel precomputed data
  const heatOff = document.createElement('canvas'), nightOff = document.createElement('canvas');
  let heatImg = null, nightImg = null;
  let lastMurphyLevel = -1, rafPending = false, playTimer = null;

  const toPx = (lon, lat) => { const p = proj(lon, lat); return [(p[0] - minX) * S, (maxY - p[1]) * S]; };
  const fromPx = (x, y) => unproj(x / S + minX, maxY - y / S);

  function distKm(lat1, lon1, lat2, lon2) {
    const dx = (lon2 - lon1) * Math.cos((lat1 + lat2) / 2 * RAD), dy = lat2 - lat1;
    return Math.hypot(dx, dy) * 111.2;
  }
  function nearestCity(lat, lon) {
    let best = null, bd = Infinity;
    for (const c of CITIES) {
      const d = distKm(lat, lon, c[2], c[3]);
      if (d < bd) { bd = d; best = c; }
    }
    return { city: best, km: bd };
  }
  function placeLabel(lat, lon) {
    const n = nearestCity(lat, lon);
    if (n.km < 100) return 'Near ' + n.city[0] + ', ' + n.city[1];
    return Math.abs(lat).toFixed(1) + '°N, ' + Math.abs(lon).toFixed(1) + '°W';
  }

  /* ------------------------------------------------------------------ *
   * Layout + base map
   * ------------------------------------------------------------------ */
  function outlinePath(ctx, scale) {
    ctx.beginPath();
    [OUT, LI].forEach(poly => {
      poly.forEach((p, i) => {
        const x = (p[0] - minX) * S * scale, y = (maxY - p[1]) * S * scale;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
    });
  }

  function drawBase() {
    const ctx = cBase.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cBase.width, cBase.height);
    outlinePath(ctx, DPR);
    const g = ctx.createLinearGradient(0, 0, 0, cBase.height);
    g.addColorStop(0, '#0f1738'); g.addColorStop(1, '#0a1029');
    ctx.fillStyle = g; ctx.fill();

    ctx.save();
    outlinePath(ctx, DPR); ctx.clip();
    ctx.strokeStyle = 'rgba(120,150,255,0.11)'; ctx.lineWidth = DPR;
    for (let lat = 25; lat <= 50; lat += 5) {
      ctx.beginPath();
      for (let lon = -126; lon <= -66; lon += 1) { const p = toPx(lon, lat); lon === -126 ? ctx.moveTo(p[0] * DPR, p[1] * DPR) : ctx.lineTo(p[0] * DPR, p[1] * DPR); }
      ctx.stroke();
    }
    for (let lon = -120; lon <= -70; lon += 10) {
      ctx.beginPath();
      for (let lat = 24; lat <= 50; lat += 1) { const p = toPx(lon, lat); lat === 24 ? ctx.moveTo(p[0] * DPR, p[1] * DPR) : ctx.lineTo(p[0] * DPR, p[1] * DPR); }
      ctx.stroke();
    }
    ctx.restore();

    outlinePath(ctx, DPR);
    ctx.shadowColor = 'rgba(94,240,255,0.7)'; ctx.shadowBlur = 10 * DPR;
    ctx.strokeStyle = 'rgba(94,240,255,0.75)'; ctx.lineWidth = 1.3 * DPR; ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.shadowBlur = 0;

    const wide = W > 700;
    const fs = (wide ? 12 : 10.5) * DPR;
    ctx.font = '600 ' + fs + 'px Inter, system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    CITIES.forEach(c => {
      if (!(c[4] === 1 || (c[4] === 2 && wide))) return;
      if (!wide && c[0] === 'Washington') return;
      const p = toPx(c[3], c[2]), x = p[0] * DPR, y = p[1] * DPR;
      ctx.fillStyle = 'rgba(234,240,255,0.9)';
      ctx.beginPath(); ctx.arc(x, y, 2.2 * DPR, 0, 7); ctx.fill();
      const right = x + 6 * DPR + ctx.measureText(c[0]).width < cBase.width - 4 * DPR;
      ctx.textAlign = right ? 'left' : 'right';
      ctx.fillStyle = 'rgba(214,226,255,0.78)';
      ctx.fillText(c[0], x + (right ? 6 : -6) * DPR, y);
    });
  }

  function layout() {
    const w = Math.max(280, Math.round(wrap.clientWidth));
    if (w === W && PX) return false;
    W = w;
    S = W / (maxX - minX);
    H = Math.round((maxY - minY) * S);
    wrap.style.height = H + 'px';
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    cBase.width = Math.round(W * DPR); cBase.height = Math.round(H * DPR);
    cHeat.width = cBase.width; cHeat.height = cBase.height;
    cNight.width = cBase.width; cNight.height = cBase.height;
    HW = Math.min(420, Math.ceil(W / 3)); HH = Math.ceil(HW * H / W);
    cGlow.width = HW * 2; cGlow.height = HH * 2;
    heatOff.width = HW; heatOff.height = HH;
    nightOff.width = HW; nightOff.height = HH;
    heatImg = heatOff.getContext('2d').createImageData(HW, HH);
    nightImg = nightOff.getContext('2d').createImageData(HW, HH);
    drawBase();
    buildPixelData();
    positionPins();
    return true;
  }

  /* Per-pixel data: land mask, trig for the sun math, and the 5 nearest weather points */
  function buildPixelData() {
    PX = null;
    if (!D) return;
    const m = document.createElement('canvas'); m.width = HW; m.height = HH;
    const mc = m.getContext('2d');
    mc.fillStyle = '#fff';
    const k = HW / W;
    mc.beginPath();
    [OUT, LI].forEach(poly => {
      poly.forEach((p, i) => { const x = (p[0] - minX) * S * k, y = (maxY - p[1]) * S * k; i === 0 ? mc.moveTo(x, y) : mc.lineTo(x, y); });
      mc.closePath();
    });
    mc.fill();
    const mask = mc.getImageData(0, 0, HW, HH).data;
    const n = HW * HH, K = 5, N = D.lat.length;
    const gx = new Float32Array(N), gy = new Float32Array(N);
    for (let j = 0; j < N; j++) { const p = toPx(D.lon[j], D.lat[j]); gx[j] = p[0] * k; gy[j] = p[1] * k; }
    const idx = [], alpha = new Uint8Array(n);
    const sinPhi = new Float32Array(n), cosPhi = new Float32Array(n), cosLon = new Float32Array(n), sinLon = new Float32Array(n);
    const nb = new Uint16Array(n * K), nw = new Float32Array(n * K);
    const bd = new Float32Array(K), bi = new Int32Array(K);
    for (let y = 0; y < HH; y++) {
      for (let x = 0; x < HW; x++) {
        const q = y * HW + x, a = mask[q * 4 + 3];
        if (a < 8) continue;
        alpha[q] = a; idx.push(q);
        const ll = fromPx((x + 0.5) / k, (y + 0.5) / k);
        if (!ll) { alpha[q] = 0; continue; }
        const phi = ll[1] * RAD, lam = ll[0] * RAD;
        sinPhi[q] = Math.sin(phi); cosPhi[q] = Math.cos(phi); cosLon[q] = Math.cos(lam); sinLon[q] = Math.sin(lam);
        bd.fill(Infinity); bi.fill(0);
        for (let j = 0; j < N; j++) {
          const dx = gx[j] - x, dy = gy[j] - y, d = dx * dx + dy * dy;
          if (d < bd[K - 1]) {
            let t = K - 1;
            while (t > 0 && bd[t - 1] > d) { bd[t] = bd[t - 1]; bi[t] = bi[t - 1]; t--; }
            bd[t] = d; bi[t] = j;
          }
        }
        let sum = 0;
        for (let t = 0; t < K; t++) { const w = 1 / (bd[t] + 2); nw[q * K + t] = w; sum += w; nb[q * K + t] = bi[t]; }
        for (let t = 0; t < K; t++) nw[q * K + t] /= sum;
      }
    }
    PX = { idx: Int32Array.from(idx), alpha, sinPhi, cosPhi, cosLon, sinLon, nb, nw, K };
  }

  /* ------------------------------------------------------------------ *
   * Weather data
   * ------------------------------------------------------------------ */
  async function fetchDirect() {
    const grid = await (await fetch('data/grid.json')).json();
    const CH = 76, out = [];
    for (let i = 0; i < grid.length; i += CH) {
      const part = grid.slice(i, i + CH);
      const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + part.map(p => p[0]).join(',') +
        '&longitude=' + part.map(p => p[1]).join(',') +
        '&hourly=precipitation,cloud_cover&forecast_days=3&timezone=GMT&timeformat=unixtime';
      const r = await fetch(url);
      if (!r.ok) throw new Error('weather ' + r.status);
      const j = await r.json();
      (Array.isArray(j) ? j : [j]).forEach(x => out.push(x));
    }
    return {
      times: out[0].hourly.time,
      lat: grid.map(p => p[0]), lon: grid.map(p => p[1]),
      precip: out.map(r => r.hourly.precipitation.map(v => v || 0)),
      cloud: out.map(r => r.hourly.cloud_cover.map(v => v || 0))
    };
  }

  async function fetchData() {
    try {
      const r = await fetch('/api/grid');
      if (!r.ok) throw new Error('api ' + r.status);
      const j = await r.json();
      if (!j.times || !j.lat) throw new Error('bad api');
      return j;
    } catch (e) {
      return fetchDirect();
    }
  }

  function ingest(raw) {
    const N = raw.lat.length, T = raw.times.length;
    const P = new Float32Array(N * T), C = new Float32Array(N * T);
    for (let j = 0; j < N; j++) for (let t = 0; t < T; t++) { P[j * T + t] = raw.precip[j][t]; C[j * T + t] = raw.cloud[j][t]; }
    const first = !D;
    const sameGrid = D && D.N === N;
    D = { N, T, times: raw.times, lat: raw.lat, lon: raw.lon, P, C };
    G = {
      sinPhi: new Float32Array(N), cosPhi: new Float32Array(N), cosLon: new Float32Array(N), sinLon: new Float32Array(N),
      p: new Float32Array(N), c: new Float32Array(N)
    };
    for (let j = 0; j < N; j++) {
      G.sinPhi[j] = Math.sin(raw.lat[j] * RAD); G.cosPhi[j] = Math.cos(raw.lat[j] * RAD);
      G.cosLon[j] = Math.cos(raw.lon[j] * RAD); G.sinLon[j] = Math.sin(raw.lon[j] * RAD);
    }
    const nowIdx = clamp(Math.round((Date.now() / 1000 - raw.times[0]) / 3600), 0, T - 1);
    const keepOffset = !first ? +slider.value : 0;
    T0 = nowIdx;
    slider.max = Math.min(48, T - 1 - T0);
    slider.value = Math.min(keepOffset, +slider.max);
    if (first || !sameGrid || !PX) buildPixelData();
  }

  async function load(showStatus) {
    const st = $('map-status');
    if (showStatus) { st.hidden = false; st.textContent = 'Checking the sky…'; }
    try {
      ingest(await fetchData());
      st.hidden = true;
      requestRender();
    } catch (e) {
      if (!D) {
        st.hidden = false;
        st.innerHTML = 'Couldn\'t load the weather data. Check your connection and try again. <button class="btn" type="button" id="retry">Retry</button>';
        $('retry').addEventListener('click', () => load(true));
      }
    }
  }

  /* ------------------------------------------------------------------ *
   * Rendering
   * ------------------------------------------------------------------ */
  function currentIndex() { return T0 + (+slider.value); }

  function loadFrame(ti) {
    const { N, T, P, C } = D;
    for (let j = 0; j < N; j++) { G.p[j] = P[j * T + ti]; G.c[j] = C[j * T + ti]; }
  }

  function renderHeat(sp) {
    if (!PX) return;
    const { idx, alpha, sinPhi, cosPhi, cosLon, sinLon, nb, nw, K } = PX;
    const hd = heatImg.data, nd = nightImg.data;
    hd.fill(0); nd.fill(0);
    const gp = G.p, gc = G.c;
    for (let m = 0; m < idx.length; m++) {
      const q = idx[m];
      if (!alpha[q]) continue;
      let p = 0, c = 0;
      const base = q * K;
      for (let t = 0; t < K; t++) { const w = nw[base + t], j = nb[base + t]; p += w * gp[j]; c += w * gc[j]; }
      const cosH = sp.cosA * cosLon[q] - sp.sinA * sinLon[q];
      const h = Math.asin(clamp(sinPhi[q] * sp.sinD + cosPhi[q] * sp.cosD * cosH, -1, 1)) / RAD;
      const ch = chanceOf(h, p, c);
      const li = ((ch + 0.5) | 0) * 4, o = q * 4, a = alpha[q] / 255;
      hd[o] = LUT[li]; hd[o + 1] = LUT[li + 1]; hd[o + 2] = LUT[li + 2]; hd[o + 3] = LUT[li + 3] * a;
      // day: a lighter slate-blue wash. night: near-black. sunrise/sunset: a thin warm line.
      let tr, tg, tb, ta;
      if (h >= 0) { tr = 130; tg = 175; tb = 240; ta = 0.26 * Math.min(1, h / 8); }
      else { tr = 2; tg = 3; tb = 14; ta = 0.8 * Math.min(1, -h / 6); }
      const ah = h < 0 ? -h : h;
      if (ah < 0.3) {
        const f = 1 - ah / 0.3, f2 = f * f;
        tr = 255; tg = 140; tb = 100; ta = Math.max(ta, 0.9 * f2);
      }
      nd[o] = tr; nd[o + 1] = tg; nd[o + 2] = tb; nd[o + 3] = ta * 255 * a;
    }
    heatOff.getContext('2d').putImageData(heatImg, 0, 0);
    nightOff.getContext('2d').putImageData(nightImg, 0, 0);

    const hc = cHeat.getContext('2d');
    hc.setTransform(1, 0, 0, 1, 0, 0); hc.clearRect(0, 0, cHeat.width, cHeat.height);
    hc.save(); outlinePath(hc, DPR); hc.clip();
    hc.imageSmoothingEnabled = true; hc.imageSmoothingQuality = 'high';
    hc.drawImage(heatOff, 0, 0, cHeat.width, cHeat.height);
    hc.restore();

    const nc = cNight.getContext('2d');
    nc.setTransform(1, 0, 0, 1, 0, 0); nc.clearRect(0, 0, cNight.width, cNight.height);
    nc.save(); outlinePath(nc, DPR); nc.clip();
    nc.imageSmoothingEnabled = true;
    nc.drawImage(nightOff, 0, 0, cNight.width, cNight.height);
    nc.restore();

    const gc2 = cGlow.getContext('2d');
    gc2.clearRect(0, 0, cGlow.width, cGlow.height);
    gc2.imageSmoothingEnabled = true;
    gc2.drawImage(heatOff, 0, 0, cGlow.width, cGlow.height);
  }

  /* Look at every weather point to find the best spot and the reason the map is dim */
  function nationalStats(sp) {
    const N = D.N;
    let best = -1, bj = 0, night = 0, high = 0, dry = 0, cloudy = 0, good = 0;
    for (let j = 0; j < N; j++) {
      const cosH = sp.cosA * G.cosLon[j] - sp.sinA * G.sinLon[j];
      const h = Math.asin(clamp(G.sinPhi[j] * sp.sinD + G.cosPhi[j] * sp.cosD * cosH, -1, 1)) / RAD;
      const ch = chanceOf(h, G.p[j], G.c[j]);
      if (ch > best) { best = ch; bj = j; }
      if (ch >= 10) good++;
      if (h <= -0.5) night++;
      else if (h >= 42) high++;
      else if (rainScore(G.p[j]) < 0.1) dry++;
      else if (cloudScore(G.c[j]) < 0.1) cloudy++;
    }
    const bh = Math.asin(clamp(G.sinPhi[bj] * sp.sinD + G.cosPhi[bj] * sp.cosD * (sp.cosA * G.cosLon[bj] - sp.sinA * G.sinLon[bj]), -1, 1)) / RAD;
    return { best, bj, bh, night: night / N, high: high / N, dry: dry / N, cloudy: cloudy / N, good: good / N };
  }

  /* Interpolated weather + exact sun angle at any point */
  function sampleAt(lat, lon, sp) {
    const N = D.N, K = 5, bd = new Float64Array(K).fill(Infinity), bi = new Int32Array(K);
    const cl = Math.cos(lat * RAD);
    for (let j = 0; j < N; j++) {
      const dx = (D.lon[j] - lon) * cl, dy = D.lat[j] - lat, d = dx * dx + dy * dy;
      if (d < bd[K - 1]) {
        let t = K - 1;
        while (t > 0 && bd[t - 1] > d) { bd[t] = bd[t - 1]; bi[t] = bi[t - 1]; t--; }
        bd[t] = d; bi[t] = j;
      }
    }
    let sw = 0, p = 0, c = 0;
    for (let t = 0; t < K; t++) { const w = 1 / (bd[t] * 111.2 * 111.2 / 40000 + 0.5); sw += w; p += w * G.p[bi[t]]; c += w * G.c[bi[t]]; }
    p /= sw; c /= sw;
    const cosH = sp.cosA * Math.cos(lon * RAD) - sp.sinA * Math.sin(lon * RAD);
    const h = Math.asin(clamp(Math.sin(lat * RAD) * sp.sinD + cl * sp.cosD * cosH, -1, 1)) / RAD;
    return { h, p, c, S: sunScore(h), R: rainScore(p), C: cloudScore(c), chance: chanceOf(h, p, c), nearKm: Math.sqrt(bd[0]) * 111.2 };
  }

  function sunDesc(h) {
    if (h <= -0.5) return 'The sun is below the horizon, so there is nothing to make a rainbow.';
    if (h < 2.5) return 'The sun is right at the horizon. Great angle, but the light is dim.';
    if (h <= 15) return 'Low sun. A rainbow here would be big and tall.';
    if (h < 42) return 'The sun is fairly high, so a rainbow would be a small arc near the horizon.';
    return 'The sun is above 42°, so any rainbow would sit below the horizon.';
  }
  function rainDesc(p) {
    if (p < 0.02) return 'No rain in the forecast here.';
    if (p < 0.15) return 'A sprinkle. Just enough to hope for.';
    if (p < 1.5) return 'Light to moderate showers: ideal for rainbows.';
    if (p < 4) return 'Steady rain. Good, but it often blocks the sun.';
    return 'Heavy rain. Too much; it blocks the sunlight.';
  }
  function cloudDesc(c) {
    if (c < 20) return 'Mostly clear sky. Plenty of sun, but little rain to light up.';
    if (c <= 55) return 'Some clouds, with sun getting through.';
    if (c < 85) return 'Mostly cloudy, with gaps where sun can peek through.';
    if (c < 95) return 'Nearly overcast. Few gaps for the sun.';
    return 'Overcast. The sun is hidden.';
  }
  const inches = mm => (mm / 25.4).toFixed(2) + ' in/hr';
  const rgbStr = t => 'rgb(' + rainbowRGB(t).join(',') + ')';

  function factorHTML(name, value, score, text) {
    return '<div class="factor"><div class="factor-head"><span>' + name + '</span><span>' + value + '</span></div>' +
      '<div class="meter"><i style="width:' + Math.round(score * 100) + '%;background:' + rgbStr(score) + '"></i></div><p>' + text + '</p></div>';
  }

  function renderSpot(sp) {
    const title = $('spot-title'), body = $('spot-body');
    if (!SEL) {
      title.textContent = 'Check a spot';
      body.innerHTML = '<p class="small">Tap the map or search a city or ZIP code to see what\'s driving the odds there.</p>';
      return null;
    }
    const s = sampleAt(SEL.lat, SEL.lon, sp);
    title.textContent = SEL.label;
    const hTxt = s.h <= -0.5 ? 'Below horizon' : Math.round(s.h) + '° high';
    body.innerHTML =
      factorHTML('Sun height', hTxt, s.S, sunDesc(s.h)) +
      factorHTML('Rain nearby', inches(s.p), s.R, rainDesc(s.p)) +
      factorHTML('Gap in the clouds', Math.round(s.c) + '% cloud', s.C, cloudDesc(s.c)) +
      '<div class="result"><span class="small">Sun × rain × cloud gap</span><strong>' + Math.round(s.chance) + '%</strong></div>';
    const tip = document.querySelector('#pins .pin-tip');
    if (tip) tip.textContent = SEL.label.replace(/^Near /, '') + ' · ' + Math.round(s.chance) + '%';
    return s;
  }

  function renderHotspot(st) {
    const el = $('hotspot-body');
    const bj = st.bj, lat = D.lat[bj], lon = D.lon[bj];
    let html = '';
    if (st.best >= 3) {
      const n = nearestCity(lat, lon);
      html += '<p class="hot-place"><span class="hot-pct">' + Math.round(st.best) + '%</span> near ' + esc(n.city[0] + ', ' + n.city[1]) + '</p>';
      html += '<p class="small">About ' + Math.max(1, Math.round(st.good * 100)) + '% of the lower 48 is at 10% or better at this hour.</p>';
    } else {
      html += '<p class="hot-place"><span class="hot-pct">No rainbow weather</span></p>';
    }
    // why the map is dim
    const reasons = [
      ['night', st.night, 'Much of the country is in darkness, and rainbows need sunlight. (Moonbows are real, but rare and very faint.)'],
      ['high', st.high, 'The sun is too high across much of the country. It has to be below 42° for a rainbow to appear above the horizon.'],
      ['dry', st.dry, 'Most of the country is dry. A rainbow needs rain falling somewhere near a patch of sunshine.'],
      ['cloudy', st.cloudy, 'Rain is out there, but thick clouds are hiding the sun.']
    ].sort((a, b) => b[1] - a[1]);
    if (st.best < 25 || reasons[0][1] > 0.5) html += '<p class="small why">Why so much of the map is dim: ' + reasons[0][2] + '</p>';
    el.innerHTML = html;
    placeStar(st.best >= 3 ? [lat, lon] : null);
  }

  function renderMurphy(spotChance, bestChance) {
    const pct = spotChance != null ? spotChance : bestChance;
    const lvl = Murphy.levelFor(pct);
    if (lvl !== lastMurphyLevel) { $('murphy').innerHTML = Murphy.svg(lvl); lastMurphyLevel = lvl; }
    $('murphy-caption').textContent = Murphy.CAPTIONS[lvl];
    $('murphy-for').textContent = spotChance != null ? 'Murphy is looking at ' + SEL.label.replace(/^Near /, '') + '.' : 'Murphy is looking at the best spot in the lower 48.';
  }

  function timeLabel() {
    const off = +slider.value, ms = D.times[currentIndex()] * 1000;
    const fmt = new Date(ms).toLocaleString(undefined, { weekday: 'short', hour: 'numeric', timeZoneName: 'short' });
    let txt = off === 0 ? 'Now · ' + fmt : fmt + ' · in ' + off + (off === 1 ? ' hour' : ' hours');
    $('time-label').textContent = txt;
    slider.setAttribute('aria-valuetext', txt);
  }

  function render() {
    rafPending = false;
    if (!D || !PX) return;
    const ti = currentIndex();
    loadFrame(ti);
    const sp = solar(D.times[ti] * 1000);
    renderHeat(sp);
    timeLabel();
    const st = nationalStats(sp);
    renderHotspot(st);
    const s = renderSpot(sp);
    renderMurphy(s ? s.chance : null, st.best);
  }
  function requestRender() { if (!rafPending) { rafPending = true; requestAnimationFrame(render); } }

  /* ------------------------------------------------------------------ *
   * Pins
   * ------------------------------------------------------------------ */
  function pctPos(lat, lon) { const p = toPx(lon, lat); return [p[0] / W * 100, p[1] / H * 100]; }
  let starLL = null;
  function placeStar(ll) { starLL = ll; positionPins(); }
  function positionPins() {
    const box = $('pins');
    if (!W) return;
    box.innerHTML = '';
    if (starLL) {
      const p = pctPos(starLL[0], starLL[1]);
      const d = document.createElement('div');
      d.className = 'star'; d.style.left = p[0] + '%'; d.style.top = p[1] + '%';
      d.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 1.5l3 6.9 7.5.7-5.7 5 1.7 7.4L12 17.6 5.5 21.5l1.7-7.4-5.7-5 7.5-.7z" fill="#ffe14d" stroke="#070a14" stroke-width="1.5" stroke-linejoin="round"/></svg>';
      box.appendChild(d);
    }
    if (SEL) {
      const p = pctPos(SEL.lat, SEL.lon);
      const d = document.createElement('div');
      d.className = 'pin'; d.style.left = p[0] + '%'; d.style.top = p[1] + '%';
      const tip = document.createElement('span');
      tip.className = 'pin-tip' + (p[0] < 18 ? ' tip-left' : p[0] > 82 ? ' tip-right' : '');
      tip.textContent = SEL.label.replace(/^Near /, '');
      d.appendChild(tip);
      box.appendChild(d);
    }
  }

  /* ------------------------------------------------------------------ *
   * Interaction
   * ------------------------------------------------------------------ */
  function say(msg, ms) {
    const el = $('search-msg');
    el.textContent = msg;
    if (msg && ms) setTimeout(() => { if (el.textContent === msg) el.textContent = ''; }, ms);
  }

  function selectSpot(lat, lon, label) {
    SEL = { lat, lon, label };
    positionPins();
    requestRender();
  }

  wrap.addEventListener('click', e => {
    if (!D) return;
    const r = wrap.getBoundingClientRect();
    const ll = fromPx(e.clientX - r.left, e.clientY - r.top);
    if (!ll) return;
    let near = Infinity;
    for (let j = 0; j < D.N; j++) near = Math.min(near, distKm(ll[1], ll[0], D.lat[j], D.lon[j]));
    if (near > 110) { say('Tap inside the lower 48 states to check a spot.', 3500); return; }
    say('');
    selectSpot(ll[1], ll[0], placeLabel(ll[1], ll[0]));
  });

  const inBounds = (lat, lon) => lat > 24.3 && lat < 49.6 && lon > -125.1 && lon < -66.8;

  async function search(q) {
    q = q.trim();
    if (!q) return;
    say('Looking that up…');
    try {
      let hit = null;
      if (/^\d{5}(-\d{4})?$/.test(q)) {
        const r = await fetch('https://api.zippopotam.us/us/' + q.slice(0, 5));
        if (r.ok) {
          const d = await r.json(), pl = d.places && d.places[0];
          if (pl) hit = { lat: +pl.latitude, lon: +pl.longitude, label: pl['place name'] + ', ' + pl['state abbreviation'] };
        }
      } else {
        const parts = q.split(',');
        const name = parts[0].trim(), stq = (parts[1] || '').trim().toLowerCase();
        const r = await fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(name) + '&count=10&language=en&format=json&countryCode=US');
        const d = await r.json();
        const list = (d.results || []).filter(g => inBounds(g.latitude, g.longitude));
        const pick = (stq && list.find(g => {
          const a = (g.admin1 || '').toLowerCase();
          return a === stq || STATE_ABBR[a] === stq.toUpperCase();
        })) || list[0];
        if (pick) hit = { lat: pick.latitude, lon: pick.longitude, label: pick.name + (pick.admin1 ? ', ' + (STATE_ABBR[pick.admin1.toLowerCase()] || pick.admin1) : '') };
      }
      if (hit && inBounds(hit.lat, hit.lon)) { say(''); selectSpot(hit.lat, hit.lon, hit.label); }
      else say('Couldn\'t find that place in the lower 48. Try a city name or a 5-digit ZIP code.');
    } catch (e) {
      say('The place lookup isn\'t responding. You can also tap the map.');
    }
  }
  $('search').addEventListener('submit', e => { e.preventDefault(); search($('search-q').value); });

  function stopPlay() { if (playTimer) { clearInterval(playTimer); playTimer = null; $('play').textContent = 'Play'; $('play').setAttribute('aria-label', 'Play forecast animation'); } }
  slider.addEventListener('input', () => { stopPlay(); requestRender(); });
  $('now').addEventListener('click', () => { stopPlay(); slider.value = 0; requestRender(); });
  $('play').addEventListener('click', () => {
    if (!D) return;
    if (playTimer) { stopPlay(); return; }
    if (+slider.value >= +slider.max) slider.value = 0;
    $('play').textContent = 'Pause'; $('play').setAttribute('aria-label', 'Pause forecast animation');
    playTimer = setInterval(() => {
      const v = +slider.value + 1;
      if (v > +slider.max) { stopPlay(); return; }
      slider.value = v; requestRender();
    }, 380);
  });

  /* ------------------------------------------------------------------ *
   * Start
   * ------------------------------------------------------------------ */
  let resizeTimer = null;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (layout()) requestRender(); }, 120);
  }
  if ('ResizeObserver' in window) new ResizeObserver(onResize).observe(wrap); else window.addEventListener('resize', onResize);

  $('murphy').innerHTML = Murphy.svg(2);
  Explainer.init();
  layout();
  load(false);
  setInterval(() => load(false), 25 * 60 * 1000);

  // for automated testing
  window.__rr = { get D() { return D; }, solar, chanceOf, proj, select: selectSpot };
})();

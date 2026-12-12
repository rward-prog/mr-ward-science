// Fetches hourly precipitation + cloud cover for the whole map grid from Open-Meteo.
// Vercel's edge cache keeps the response for an hour, so every visitor shares one set of
// upstream requests (about 300 calls/hour no matter how many people visit).
const GRID = require('../data/grid.json'); // [[lat, lon], ...]

const CHUNK = 76; // locations per upstream request
const ENDPOINT = 'https://api.open-meteo.com/v1/forecast';

async function fetchChunk(points, attempt = 0) {
  const lat = points.map(p => p[0]).join(',');
  const lon = points.map(p => p[1]).join(',');
  const url = `${ENDPOINT}?latitude=${lat}&longitude=${lon}` +
    '&hourly=precipitation,cloud_cover&forecast_days=3&timezone=GMT&timeformat=unixtime';
  const r = await fetch(url);
  if (!r.ok) {
    if (attempt < 2 && (r.status === 429 || r.status >= 500)) {
      await new Promise(res => setTimeout(res, 600 * (attempt + 1)));
      return fetchChunk(points, attempt + 1);
    }
    throw new Error('Open-Meteo returned ' + r.status);
  }
  const data = await r.json();
  return Array.isArray(data) ? data : [data];
}

module.exports = async (req, res) => {
  try {
    const chunks = [];
    for (let i = 0; i < GRID.length; i += CHUNK) chunks.push(GRID.slice(i, i + CHUNK));
    const results = (await Promise.all(chunks.map(c => fetchChunk(c)))).flat();
    if (results.length !== GRID.length) throw new Error('Unexpected number of locations');

    const times = results[0].hourly.time;
    const precip = results.map(r => r.hourly.precipitation.map(v => Math.round((v || 0) * 100) / 100));
    const cloud = results.map(r => r.hourly.cloud_cover.map(v => Math.round(v || 0)));

    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=3600');
    res.status(200).json({
      updated: Date.now(),
      times,
      lat: GRID.map(p => p[0]),
      lon: GRID.map(p => p[1]),
      precip,
      cloud
    });
  } catch (err) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: 'Weather data is unavailable right now.' });
  }
};

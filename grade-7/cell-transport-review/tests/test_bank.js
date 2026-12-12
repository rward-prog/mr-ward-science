'use strict';
/* Question validity + answer-key accuracy. Every template is generated many times and the correct answer is
   recomputed here with independent tables and formulas (not by calling the generator's own logic). */
const vm = require('vm');
const ctx = require('./load.js')(['roster', 'core', 'unit', 'qapi', 'banks', 'registry']);
const run = s => vm.runInContext(s, ctx);
let fails = 0, checks = 0;
function bad(msg) { fails++; if (fails <= 60) console.log('  FAIL:', msg); }
const strip = h => String(h).replace(/<svg[\s\S]*?<\/svg>/g, '[diagram]').replace(/<[^>]+>/g, '').replace(/&times;/g, 'x').replace(/&minus;/g, '-').trim();
const keys = run('QDEFS.order');
const N = Number(process.env.N || 1500);
const correctOf = q => strip(q.choices.find(c => c.ok).html);
const wrongsOf = q => q.choices.filter(c => !c.ok).map(c => strip(c.html));
const topics = run('UNIT.topics.map(t => t.id)').concat(['chal', 'sadv']);
const fmt = (x, n) => run('fmt')(x, n);

function structural(q, key) {
  checks++;
  if (q.choices.length !== 4) bad(key + ': needs exactly 4 choices, has ' + q.choices.length);
  if (q.choices.filter(c => c.ok).length !== 1) bad(key + ': needs exactly one correct choice');
  if (new Set(q.choices.map(c => c.html)).size !== 4) bad(key + ': duplicate choices: ' + q.choices.map(c => strip(c.html)).join(' | '));
  q.choices.forEach(c => { if (!c.ok && (!c.why || c.why.length < 8)) bad(key + ': wrong choice missing explanation'); });
  const blob = q.prompt + ' ' + q.explain + ' ' + q.choices.map(c => c.html + c.why).join(' ');
  if (/undefined|NaN|\[object|\bnull\b/.test(blob.replace(/<svg[\s\S]*?<\/svg>/g, ''))) bad(key + ': contains undefined/NaN/object text: ' + strip(blob).slice(0, 140));
  if (/<svg/.test(blob) && /undefined|NaN/.test(blob)) bad(key + ': undefined/NaN inside a diagram');
  if (!q.explain || q.explain.length < 15) bad(key + ': missing explanation');
  if (topics.indexOf(q.topic) < 0) bad(key + ': unknown topic');
  if (!(q.prior >= 0 && q.prior <= 100)) bad(key + ': prior out of range');
  const prefix = { part: 'PAR-', sol: 'SOL-', bil: 'BIL-', prm: 'PRM-', osm: 'OSM-', ton: 'TON-', lab: 'LAB-', trn: 'TRN-', chal: 'CH-', sadv: 'SA-' }[q.topic];
  if (key.indexOf(prefix) !== 0) bad(key + ': ID prefix does not match topic ' + q.topic);
  q.choices.forEach(c => { if (!c.ok && strip(c.html) === correctOf(q)) bad(key + ': a wrong choice equals the right answer'); });
}
const REG = run('REGISTRY');
keys.forEach(k => { if (REG.indexOf(k) < 0) bad(k + ' missing from registry'); });
if (keys.length !== new Set(keys).size) bad('duplicate IDs');
if (REG.length > 255) bad('registry over 255');

/* ---- independent tables ---- */
const REL = (out, inn) => out > inn ? 'Hypertonic' : out < inn ? 'Hypotonic' : 'Isotonic';
const HEAD = ['hydrophilic', 'polar', 'the part that loves water', 'the phosphate group', 'the part that touches the water'];
const TAIL = ['hydrophobic', 'nonpolar', 'the part that hates water', 'the lipid', 'the part in the middle of the membrane, away from the water'];
const SOLTAB = { 'a drink mix stirred into water': ['The drink mix', 'The water'], 'hot cocoa powder stirred into milk': ['The cocoa powder', 'The milk'], 'salt stirred into water': ['The salt', 'The water'],
  'sugar stirred into iced tea': ['The sugar', 'The tea'], 'Jello powder stirred into hot water': ['The Jello powder', 'The hot water'], 'honey stirred into warm water': ['The honey', 'The water'] };
const CAN = ['Water', 'Oxygen', 'CO\u2082'], CANT = ['Sugar', 'Salt', 'K\u207a ions', 'Na\u207a ions', 'Ca\u00b2\u207a ions'];
const EGGEXP = { 'A shell-free egg is placed in vinegar': 'bigger', 'A shell-free egg is placed in corn syrup': 'smaller', 'A shrunken egg that sat in corn syrup is placed in pure water': 'bigger', 'A shell-free egg is placed in distilled water': 'bigger',
  'A shell-free egg is placed in a very salty solution': 'smaller', 'A shell-free egg is placed in a solution with the same concentration of solutes as the egg': 'same' };
const PASSIVE = ['Diffusion', 'Osmosis', 'Facilitated diffusion'], ACTIVE = ['A protein pump', 'Endocytosis'];
const LANEQ = { 'Which lane shows active transport?': 'act', 'Which lane shows facilitated diffusion?': 'fac', 'In which lane do the particles cross the bilayer on their own, with the gradient and no energy?': 'diff',
  'In which lane can the particles NOT get across the membrane at all?': 'blk', 'Which lane uses ATP from the cell?': 'act', 'In which lane do particles move against the concentration gradient?': 'act', 'Which lane has a protein helping the particles across, but no energy spent?': 'fac' };
const SALTS = { NaCl: 2, KCl: 2, 'CaCl\u2082': 3, 'MgCl\u2082': 3, glucose: 1, sucrose: 1 };
const TESTPAIRS = ['20/15', '15/80', '5/0'];

const CHECK = {
  'PAR-T1'(q) { const m = q.meta; if (m.nA === m.nB) bad('PAR-T1 equal counts'); return nameEq(correctOf(q), m.nA > m.nB ? 'From side A to side B' : 'From side B to side A'); },
  'PAR-T2'(q) { const m = q.meta; return nameEq(correctOf(q), m.ask === 'fast' ? 'A hot gas' : 'A cold liquid') && new RegExp(m.ask === 'fast' ? 'fastest' : 'slowest').test(q.prompt); },
  'PAR-T3'(q) {
    const t = /Area A has (\d+) particles in (\d+) cm\u00b2. Area B has (\d+) particles in (\d+) cm\u00b2/.exec(q.prompt); if (!t) return false;
    const c1 = t[1] / t[2], c2 = t[3] / t[4]; return c1 !== c2 && correctOf(q) === (c1 > c2 ? 'Area A' : 'Area B');
  },
  'SOL-T1'(q) {
    const sc = Object.keys(SOLTAB).find(s => q.prompt.indexOf(s) >= 0); if (!sc) return false;
    const ask = /the (solute|solvent|solution)\?/.exec(q.prompt)[1], t = SOLTAB[sc], right = correctOf(q);
    if (ask === 'solute') return right === t[0]; if (ask === 'solvent') return right === t[1];
    return right !== t[0] && right !== t[1] && right !== 'Neither one' && wrongsOf(q).indexOf(t[0]) >= 0 && wrongsOf(q).indexOf(t[1]) >= 0;
  },
  'SOL-T2'(q) { return ['Sand', 'Pebbles', 'Sawdust'].indexOf(correctOf(q)) >= 0 && wrongsOf(q).every(w => ['Salt', 'Sugar', 'Drink mix', 'Jello powder', 'Honey'].indexOf(w) >= 0); },
  'BIL-T1'(q) { return lipidCheck(q); },
  'BIL-T2'(q) { return lipidCheck(q); },
  'PRM-T1'(q) { return CAN.indexOf(correctOf(q)) >= 0 && wrongsOf(q).every(w => CANT.indexOf(w) >= 0); },
  'PRM-T2'(q) { return CANT.indexOf(correctOf(q)) >= 0 && wrongsOf(q).every(w => CAN.indexOf(w) >= 0) && wrongsOf(q).length === 3; },
  'OSM-T1'(q) { const m = q.meta; const exp = m.nA === m.nB ? 'Equally in both directions' : m.nA > m.nB ? 'Toward side A' : 'Toward side B';
    const dots = (q.prompt.match(/class="sol"/g) || []).length; return correctOf(q) === exp && dots === m.nA + m.nB; },
  'OSM-T2'(q) { const m = q.meta; const dots = (q.prompt.match(/class="sol"/g) || []).length; return m.nA !== m.nB && correctOf(q) === (m.nA < m.nB ? 'Side A' : 'Side B') && dots === m.nA + m.nB; },
  'OSM-T3'(q) {
    const t = /with (\d+)% solutes inside into a solution with (no solutes \(distilled water\)|(\d+)% solutes)/.exec(q.prompt); if (!t) return false;
    const inn = +t[1], out = t[3] ? +t[3] : 0; if (TESTPAIRS.indexOf(inn + '/' + out) >= 0) bad('OSM-T3 reuses a pair from the real test: ' + inn + '/' + out);
    const exp = out > inn ? 'Out of the cell' : out < inn ? 'Into the cell' : 'Equally into and out of the cell'; return correctOf(q) === exp;
  },
  'TON-T1'(q) {
    const t = /A cell has (\d+)% solutes inside. It is placed in (distilled water \(pure water, 0% solutes\)|a solution with (\d+)% solutes)/.exec(q.prompt); if (!t) return false;
    const inn = +t[1], out = t[3] ? +t[3] : 0; if (TESTPAIRS.indexOf(inn + '/' + out) >= 0) bad('TON-T1 reuses a test pair');
    return correctOf(q) === REL(out, inn);
  },
  'TON-T2'(q) {
    const t = /A cell has (\d+)% solutes inside. Which solution is (hypotonic|hypertonic|isotonic) to the cell\?/.exec(q.prompt); if (!t) return false;
    const x = +t[1], kind = t[2], val = +/(\d+)%/.exec(correctOf(q))[1];
    if (REL(val, x).toLowerCase() !== kind) return false;
    return wrongsOf(q).every(w => REL(+/(\d+)%/.exec(w)[1], x).toLowerCase() !== kind);
  },
  'TON-T3'(q) {
    const t = /A cell with (\d+)% solutes is in (distilled water|a (\d+)% solution)/.exec(q.prompt); if (!t) return false;
    const inn = +t[1], out = t[3] ? +t[3] : 0, r = REL(out, inn);
    if (TESTPAIRS.indexOf(inn + '/' + out) >= 0) bad('TON-T3 reuses a test pair');
    const c = correctOf(q); return r === 'Hypotonic' ? /^The cell swells/.test(c) : r === 'Hypertonic' ? /^The cell shrinks/.test(c) : /with water moving in and out equally$/.test(c);
  },
  'TON-T4'(q) {
    const t = /Inside the cell: (\d+) percent solutes. (Outside: distilled water.|Outside: (\d+) percent solutes.)/.exec(q.prompt); if (!t) return false;
    const inn = +t[1], out = t[3] ? +t[3] : 0; if (TESTPAIRS.indexOf(inn + '/' + out) >= 0) bad('TON-T4 reuses a test pair');
    const txtOut = out === 0 ? 'Solution: distilled water' : 'Solution: ' + out + '% solutes';
    return correctOf(q) === REL(out, inn) && q.prompt.indexOf(txtOut) >= 0 && q.prompt.indexOf(inn + '% solutes') >= 0;
  },
  'LAB-T1'(q) {
    const m = /was put in (.+?) and (got bigger|got smaller|stayed the same size)/.exec(q.prompt); if (!m) return false;
    const c = correctOf(q), g = m[2]; return g === 'got bigger' ? c === 'Hypotonic' : g === 'got smaller' ? c === 'Hypertonic' : c === 'Isotonic';
  },
  'LAB-T2'(q) {
    const sc = Object.keys(EGGEXP).sort((a, b) => b.length - a.length).find(s => q.prompt.indexOf(s + '.') === 0); if (!sc) return false;
    const c = correctOf(q), e = EGGEXP[sc]; return e === 'bigger' ? /^The egg gets bigger/.test(c) : e === 'smaller' ? /^The egg gets smaller/.test(c) : /^The egg stays the same size, with water/.test(c);
  },
  'TRN-T1'(q) {
    const svg = /<svg[\s\S]*?<\/svg>/.exec(q.prompt)[0], item = Object.keys(LANEQ).find(s => q.prompt.indexOf(s) >= 0); if (!item) return false;
    /* read the lane types back from the drawing itself: protein shapes, ATP, X marks */
    const lanes = [0, 1, 2, 3].map(i => { const x0 = 10 + i * 136, x1 = x0 + 128, inLane = x => x >= x0 && x <= x1;
      const pump = (svg.match(/<ellipse class="prot" cx="([\d.]+)"/g) || []).some(s => inLane(+/cx="([\d.]+)"/.exec(s)[1]));
      const chan = (svg.match(/<rect class="prot" x="([\d.]+)"/g) || []).some(s => inLane(+/x="([\d.]+)"/.exec(s)[1]));
      const blk = (svg.match(/<line class="blocked" x1="([\d.]+)"/g) || []).some(s => inLane(+/x1="([\d.]+)"/.exec(s)[1]));
      return pump ? 'act' : chan ? 'fac' : blk ? 'blk' : 'diff'; });
    if (JSON.stringify(lanes) !== JSON.stringify(q.meta.types)) { bad('TRN-T1 drawing does not match its lane list: ' + JSON.stringify(lanes) + ' vs ' + JSON.stringify(q.meta.types)); return false; }
    const want = lanes.indexOf(LANEQ[item]); return correctOf(q) === 'Lane ' + 'ABCD'[want] && lanes.filter(l => l === LANEQ[item]).length === 1;
  },
  'TRN-T2'(q) {
    const c = correctOf(q), w = wrongsOf(q);
    if (/type of active transport/.test(q.prompt)) return ACTIVE.indexOf(c) >= 0 && w.every(x => PASSIVE.indexOf(x) >= 0);
    return PASSIVE.indexOf(c) >= 0 && w.filter(x => ACTIVE.indexOf(x) >= 0).length === 2 && w.some(x => /low concentration to a high/.test(x));
  },
  'TRN-T3'(q) {
    const t = /There are (\d+) particles per area (.+?) and (\d+) particles per area (.+?)\. Particles move from/.exec(q.prompt); if (!t) return false;
    const from = +t[1], to = +t[3]; if (Math.abs(from - to) < 6) return false;
    return correctOf(q).indexOf(from < to ? 'Active transport' : 'Passive transport') === 0;
  },
  'CH-T1'(q) {
    const t = /mass of (\d+) g before it goes in (vinegar|corn syrup) and (\d+) g after/.exec(q.prompt); if (!t) return false;
    const s = +t[1], e = +t[3], pct = Math.round(Math.abs(e - s) / s * 1000) / 10, up = e > s;
    if ((t[2] === 'vinegar') !== up) bad('CH-T1 direction does not match vinegar/corn syrup');
    return correctOf(q) === (up ? 'An increase of ' : 'A decrease of ') + fmt(pct, 3) + '%';
  },
  'CH-T2'(q) {
    const t = /gained (\d+)% in mass in distilled water \(0% salt\) and lost (\d+)% in (\d+)% salt water/.exec(q.prompt); if (!t) return false;
    const m1 = +t[1], m2 = -t[2], c2 = +t[3], c0 = c2 * m1 / (m1 - m2); const slope = (m2 - m1) / c2; const at0 = (0 - m1) / slope;
    return Math.abs(c0 - at0) < 1e-9 && correctOf(q) === 'About ' + fmt(c0, 3) + '% salt';
  },
  'SA-T1'(q) {
    const t = /osmolarity \(mOsm\/L\) of a (\d+) mM (.+?) solution/.exec(q.prompt); if (!t) return false; return correctOf(q) === (SALTS[t[2]] * +t[1]) + ' mOsm/L';
  },
  'SA-T2'(q) {
    const t = /(.+?) cannot cross its membrane. The cell is placed in (\d+) mM (.+?)\. The solution/.exec(q.prompt); if (!t) return false;
    const osm = SALTS[t[3]] * +t[2]; return correctOf(q) === (osm < 300 ? 'Hypotonic' : osm > 300 ? 'Hypertonic' : 'Isotonic');
  },
  'SA-T3'(q) {
    const t = /solute potential of \u2212([\d.]+) MPa and a pressure potential of \+([\d.]+) MPa. It sits in an open solution \(pressure potential 0\) with a solute potential of \u2212([\d.]+) MPa/.exec(q.prompt); if (!t) return false;
    const cell = Math.round(-t[1] * 10 + t[2] * 10), sol = Math.round(-t[3] * 10);
    return correctOf(q) === (cell > sol ? 'Out of the cell' : cell < sol ? 'Into the cell' : 'No net movement');
  },
  'SA-T4'(q) {
    const t = /of a ([\d.]+) M (.+?) solution \(i = (\d)\)/.exec(q.prompt); if (!t) return false;
    if (SALTS[t[2]] !== +t[3]) return false;
    const v = -(+t[3]) * (+t[1]) * 0.00831 * 298; return correctOf(q) === '\u2212' + fmt(Math.abs(v), 2) + ' MPa';
  }
};
function nameEq(a, b) { return a === b; }
function lipidCheck(q) {
  const m = q.meta; const prop = /Which labeled part is (.+)\?/.exec(strip(q.prompt))[1];
  const head = HEAD.indexOf(prop) >= 0, tail = TAIL.indexOf(prop) >= 0; if (head === tail) return false;
  const svg = /<svg[\s\S]*?<\/svg>/.exec(q.prompt)[0];
  if (svg.indexOf('>' + m.headTag + '</text>') < 0 || svg.indexOf('>' + m.tailTag + '</text>') < 0) return false;
  return correctOf(q) === 'Part ' + (head ? m.headTag : m.tailTag) && m.headTag !== m.tailTag;
}

let countsByTopic = {};
keys.forEach(key => {
  const d = run('QDEFS.byKey["' + key + '"]');
  const reps = d.kind === 'template' ? N : 1;
  countsByTopic[d.topic] = (countsByTopic[d.topic] || 0) + 1;
  let pass = true;
  for (let i = 0; i < reps; i++) {
    run('setRng(mulberry32(' + (1000 + i * 7919 + key.length * 31) + '))');
    const q = run('makeQuestion("' + key + '")');
    structural(q, key);
    if (d.kind !== 'template') continue;
    if (!CHECK[key]) { bad(key + ': no independent check written for this template'); break; }
    let ok = false; try { ok = CHECK[key](q); } catch (e) { bad(key + ': check crashed: ' + e.message + ' on ' + strip(q.prompt).slice(0, 100)); break; }
    if (!ok) { bad(key + ': answer key mismatch. prompt: ' + strip(q.prompt).slice(0, 160) + ' | key: ' + correctOf(q) + ' | meta: ' + JSON.stringify(q.meta).slice(0, 120)); break; }
  }
});
/* fixed items: no repeated prompts, and the key sentence is not given away by a wrong choice that equals it */
const seen = {}; keys.forEach(k => { const d = run('QDEFS.byKey["' + k + '"]'); if (d.kind === 'fixed') { const p = strip(d.prompt).toLowerCase(); if (seen[p]) bad(k + ': same prompt as ' + seen[p]); seen[p] = k; } });
const graded = keys.filter(k => !run('QDEFS.byKey["' + k + '"].chal')).length;
console.log('IDs by topic:', JSON.stringify(countsByTopic), ' graded IDs: ' + graded + ', Challenge: ' + (countsByTopic.chal || 0) + ', Super Advanced: ' + (countsByTopic.sadv || 0));
console.log('Checked ' + checks + ' generated questions across ' + keys.length + ' IDs (' + N + ' per template). Failures: ' + fails);
process.exit(fails ? 1 : 0);

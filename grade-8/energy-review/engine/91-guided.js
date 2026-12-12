'use strict';
/* ======================= GUIDED PROBLEMS, MOCK TEST, FORMULA SHEET =======================
   Turned on by a unit that defines UNIT.guided (guided scenarios) and/or UNIT.mock (mock test blueprint),
   and by FORMULAS (formula sheet button). Units without them are unchanged. */

/* ---------- formula sheet ---------- */
function formulaSheet() {
  if (typeof FORMULAS === 'undefined') return '';
  return '<div class="fsheet" role="region" aria-label="Formula sheet"><b>Formula sheet</b> <span class="small">All problems take place on Earth where g = 9.8 m/s².</span>' +
    '<table><tbody>' + FORMULAS.map(f => '<tr><td>' + f[0] + '</td><td><b>' + f[1] + '</b></td><td class="small">' + f[2] + '</td></tr>').join('') + '</tbody></table></div>';
}
function formulaButton() { return (typeof FORMULAS === 'undefined') ? '' : '<button class="btn quiet" data-act="formulas">Formula sheet</button>'; }

/* Build a question from a fixed seed, so every part of one guided problem sees the same scenario. */
function makeSeeded(key, seed) { setRng(mulberry32(seed)); try { return makeQuestion(key); } finally { setRng(Math.random); } }
function newSeed() { return (Math.random() * 0x7ffffff0 | 0) + 1; }

/* ---------- guided problems ---------- */
function guidedPanel() {
  return '<div class="panel"><h3>Pick a guided problem</h3><p class="small">Each one has several parts that build on each other, like the multi-part problems on a real test. You get a model solution at the end.</p><div class="list">' +
    UNIT.guided.map(g => '<button class="row" data-act="start-guided" data-id="' + g.sid + '"><span class="rt"><b>' + esc(g.title) + '</b><small>' + g.parts.length + ' parts: ' + g.topics.map(t => esc(UNIT.topicById[t].name)).join(', ') + '</small></span></button>').join('') +
    '<button class="row" data-act="start-guided" data-id="random"><span class="rt"><b>Surprise me</b><small>A random one, with fresh numbers</small></span></button></div></div>';
}
function startGuided(sid) {
  if (sid === 'random') sid = pick(UNIT.guided).sid;
  const g = UNIT.guided.find(x => x.sid === sid);
  SESSION = { mode: 'guided', sid: sid, seed: newSeed(), scope: { type: 'guided', topics: g.topics, label: g.title }, queue: g.parts.slice(), idx: 0, results: [], recent: [] };
  nextQuestion();
}
function finishGuided() { SESSION.finished = { kind: 'guided' }; go('#/gresult'); }
function gresultView() {
  const s = SESSION; if (!s || s.mode !== 'guided' || !s.finished) return homeView();
  const g = UNIT.guided.find(x => x.sid === s.sid), spec = GUIDED[s.sid];
  setRng(mulberry32(s.seed)); let st; try { st = spec.scenario(); } finally { setRng(Math.random); }
  const ok = s.results.filter(r => r.ok).length;
  return shell('<section class="card"><p class="kicker">Guided problem done</p><h1>' + esc(g.title) + ': ' + ok + ' of ' + s.queue.length + ' parts right</h1>' +
    '<div class="gintro">' + spec.intro(st) + '</div><h2>Model solution</h2><p class="small">This is how to show your work on a test: write the formula, substitute with units, then give the answer with the right significant figures and a unit label.</p>' +
    '<ol class="model">' + spec.model(st).map(l => '<li>' + l + '</li>').join('') + '</ol>' +
    '<div class="btns"><button class="btn" data-act="start-guided" data-id="random">Another guided problem</button><button class="btn ghost" data-act="start-guided" data-id="' + s.sid + '">Same problem, new numbers</button><a class="btn ghost" href="#/">Home</a></div></section>');
}

/* ---------- mock test ---------- */
let MOCK = null, MOCK_TIMER = null;
function mockStartView() {
  const m = UNIT.mock, nTF = 3, parts = m.partII.length;
  return shell('<section class="card"><p class="kicker">Practice test</p><h1>Mock test</h1>' +
    '<p>A practice test built like the real quiz: <b>Part I</b> has ' + m.mcTopics.length + ' multiple-choice questions and ' + nTF + ' true/false questions with a reason. <b>Part II</b> has ' + parts + ' multi-part problems where you carry your work from part to part.</p>' +
    '<ul><li>No hints, no “Show me how,” and no difficulty ratings until you submit.</li><li>The formula sheet is available, just like on the test.</li><li>You can go back, change answers, and mark questions to review.</li><li>You get a score and a breakdown by topic, with an explanation for every question.</li></ul>' +
    '<div class="btns"><button class="btn" data-act="mock-start" data-timed="1">Start (timed, ' + m.minutes + ' minutes)</button><button class="btn ghost" data-act="mock-start" data-timed="0">Start (no timer)</button><a class="btn quiet" href="#/">Back</a></div></section>');
}
function buildMock(timed) {
  const m = UNIT.mock, used = {}, items = [];
  const eligible = k => !QDEFS.byKey[k].chal && !used[k] && !/^GD-/.test(k) && !/^QT-/.test(k);   // guided parts and true/false items have their own slots
  m.mcTopics.forEach(t => {
    const ks = shuffle(keysOfTopic(t).filter(eligible)), k = ks[0]; used[k] = 1;
    items.push({ key: k, q: makeQuestion(k), pts: 1, part: 'I', kind: 'Multiple choice' });
  });
  shuffle(m.tfKeys.slice()).slice(0, 3).forEach(k => items.push({ key: k, q: makeQuestion(k), pts: 1, part: 'I', kind: 'True/false with a reason' }));
  m.partII.forEach(pair => {
    const sid = pick(pair), g = UNIT.guided.find(x => x.sid === sid), seed = newSeed();
    g.parts.forEach((pk, i) => { const q = makeSeeded(pk, seed); items.push({ key: pk, q: q, pts: q.meta.pts || 3, part: 'II', kind: g.title + ', part ' + 'ABCD'[i] }); });
  });
  items.forEach(it => { it.picked = null; it.flag = false; });
  MOCK = { items: items, i: 0, timed: !!timed, deadline: timed ? Date.now() + m.minutes * 60000 : null, submitted: false, showF: false };
  clearInterval(MOCK_TIMER);
  if (timed) MOCK_TIMER = setInterval(() => {
    const el = document.getElementById('clock'); if (!MOCK || MOCK.submitted) { clearInterval(MOCK_TIMER); return; }
    const left = Math.max(0, MOCK.deadline - Date.now()); if (el) el.textContent = fmtClock(left);
    if (left <= 0) { clearInterval(MOCK_TIMER); submitMock(); }
  }, 1000);
}
function fmtClock(ms) { const s = Math.ceil(ms / 1000), mm = Math.floor(s / 60), ss = s % 60; return mm + ':' + (ss < 10 ? '0' : '') + ss; }
function mockView() {
  if (!MOCK || MOCK.submitted) return mockStartView();
  const M = MOCK, it = M.items[M.i], q = it.q, nI = M.items.filter(x => x.part === 'I').length;
  const answered = M.items.filter(x => x.picked !== null).length;
  const nav = M.items.map((x, i) => '<button class="mn' + (i === M.i ? ' cur' : '') + (x.picked !== null ? ' ans' : '') + (x.flag ? ' flag' : '') + '" data-act="m-goto" data-i="' + i + '" aria-label="Question ' + (i + 1) + (x.picked !== null ? ', answered' : ', not answered') + (x.flag ? ', marked' : '') + '">' + (i + 1) + '</button>').join('');
  const choices = q.choices.map((c, i) => '<li><button class="ch' + (i === it.picked ? ' sel' : '') + '" data-act="m-choose" data-i="' + i + '" aria-pressed="' + (i === it.picked) + '"><span class="ltr">' + LETTERS[i] + '</span><span class="ctext">' + c.html + '</span></button></li>').join('');
  return shell('<section class="card q"><div class="qhead"><span class="mode">Mock test</span><span class="chip">Part ' + it.part + '</span><span class="prog">Question ' + (M.i + 1) + ' of ' + M.items.length + ' · ' + it.pts + ' point' + (it.pts > 1 ? 's' : '') + '</span>' +
    (M.timed ? '<span class="clock" role="timer" aria-label="Time left">Time left <b id="clock">' + fmtClock(Math.max(0, M.deadline - Date.now())) + '</b></span>' : '') + '</div>' +
    '<div class="mnav" aria-label="Question navigator">' + nav + '</div>' +
    '<div class="prompt">' + q.prompt + '</div>' + (M.showF ? formulaSheet() : '') +
    '<ol class="choices' + (q.choices.every(c => c.html.indexOf('<svg') === 0) ? ' diag' : '') + '">' + choices + '</ol>' +
    '<div class="btns"><button class="btn ghost" data-act="m-prev"' + (M.i === 0 ? ' disabled' : '') + '>Previous</button><button class="btn" data-act="m-next"' + (M.i === M.items.length - 1 ? ' disabled' : '') + '>Next</button>' +
    '<button class="btn quiet" data-act="m-flag">' + (it.flag ? 'Unmark' : 'Mark for review') + '</button>' + formulaButton() + '</div>' +
    '<div class="btns"><button class="btn" data-act="m-submit">Submit test (' + answered + ' of ' + M.items.length + ' answered)</button><button class="btn quiet" data-act="m-stop">Stop and go home</button></div></section>', { cls: 'wide' });
}
function submitMock() {
  const M = MOCK; if (!M || M.submitted) return;
  M.submitted = true; clearInterval(MOCK_TIMER);
  M.items.forEach(it => { if (it.picked !== null) { const ok = !!it.q.choices[it.picked].ok; it.ok = ok; recordLocal(it.key, ok, null, null); reportClass(it.key, ok); } else it.ok = false; });
  go('#/mockresult');
}
function mockResultView() {
  const M = MOCK; if (!M || !M.submitted) return homeView();
  const tot = M.items.reduce((a, it) => a + it.pts, 0), got = M.items.reduce((a, it) => a + (it.ok ? it.pts : 0), 0);
  const byPart = {}, byTopic = {};
  M.items.forEach(it => { const p = byPart[it.part] || (byPart[it.part] = [0, 0]); p[1] += it.pts; if (it.ok) p[0] += it.pts; const t = byTopic[it.q.topic] || (byTopic[it.q.topic] = [0, 0]); t[1] += it.pts; if (it.ok) t[0] += it.pts; });
  const partRows = Object.keys(byPart).map(p => '<div class="grow"><b>Part ' + p + '</b><span>' + byPart[p][0] + ' of ' + byPart[p][1] + ' points</span><div class="bars"><i class="bar b1" style="width:' + Math.round(100 * byPart[p][0] / byPart[p][1]) + '%"></i></div></div>').join('');
  const topicRows = Object.keys(byTopic).map(t => '<div class="grow"><b>' + esc(UNIT.topicById[t].name) + '</b><span>' + byTopic[t][0] + ' of ' + byTopic[t][1] + ' points</span><div class="bars"><i class="bar b1" style="width:' + Math.round(100 * byTopic[t][0] / byTopic[t][1]) + '%"></i></div></div>').join('');
  const review = M.items.map((it, i) => {
    const q = it.q, pc = it.picked === null ? null : q.choices[it.picked], right = q.choices.find(c => c.ok);
    return '<article class="rev ' + (it.ok ? 'rev-ok' : 'rev-no') + '"><p class="kicker">Question ' + (i + 1) + ' · Part ' + it.part + ' · ' + esc(it.kind) + ' · ' + (it.ok ? it.pts : 0) + ' of ' + it.pts + '</p><div class="prompt">' + q.prompt + '</div>' +
      '<p><b>Your answer:</b> ' + (pc ? pc.html : '<i>no answer</i>') + '</p>' + (it.ok ? '' : '<p><b>Right answer:</b> ' + right.html + '</p>' + (pc ? '<p class="small"><b>Why not yours?</b> ' + esc(pc.why) + '</p>' : '')) +
      '<p class="small"><b>Why it works:</b> ' + esc(q.explain.replace(/<[^>]+>/g, '')) + '</p></article>';
  }).join('');
  return shell('<section class="card"><p class="kicker">Mock test done</p><h1>' + got + ' of ' + tot + ' points</h1><p>' + Math.round(100 * got / tot) + '%. Everything below is saved on this device. Look at the topics with the shortest bars first.</p>' +
    '<div class="growth"><h2>By part</h2>' + partRows + '<h2>By topic</h2>' + topicRows + '</div>' +
    '<div class="btns"><button class="btn" data-act="mock-start" data-timed="' + (M.timed ? 1 : 0) + '">Take another (fresh numbers)</button><a class="btn ghost" href="#/code">Save my code</a><a class="btn ghost" href="#/">Home</a></div></section>' +
    '<section class="card"><h2>Review every question</h2>' + review + '</section>', { cls: 'wide' });
}

/* ---------- wiring (the main UI looks these up) ---------- */
const EXTRA_ROUTES = { '#/gresult': gresultView, '#/mock': mockStartView, '#/mockq': mockView, '#/mockresult': mockResultView };
const EXTRA_OPT = {
  guided() { HOME.panel = HOME.panel === 'guided' ? null : 'guided'; render(); },
  mock() { go('#/mock'); }
};
function _keep(fn) { window.__noscroll = true; try { fn(); } finally { window.__noscroll = false; } }
Object.assign(ACT, {
  'start-guided'(el) { startGuided(el.dataset.id); },
  formulas() { const t = (MOCK && !MOCK.submitted && location.hash === '#/mockq') ? MOCK : SESSION; if (!t) return; t.showF = !t.showF; _keep(render); },
  'mock-start'(el) { buildMock(el.dataset.timed === '1'); go('#/mockq'); },
  'm-choose'(el) { MOCK.items[MOCK.i].picked = Number(el.dataset.i); _keep(render); },
  'm-prev'() { if (MOCK.i > 0) { MOCK.i -= 1; render(); } },
  'm-next'() { if (MOCK.i < MOCK.items.length - 1) { MOCK.i += 1; render(); } },
  'm-goto'(el) { MOCK.i = Number(el.dataset.i); render(); },
  'm-flag'() { const it = MOCK.items[MOCK.i]; it.flag = !it.flag; _keep(render); },
  'm-submit'() {
    const left = MOCK.items.filter(x => x.picked === null).length;
    if (left && !window.confirm(left + ' question' + (left > 1 ? 's are' : ' is') + ' not answered yet. Submit anyway?')) return;
    submitMock();
  },
  'm-stop'() { if (window.confirm('Stop this test? Your answers will not be scored.')) { clearInterval(MOCK_TIMER); MOCK = null; go('#/'); } }
});

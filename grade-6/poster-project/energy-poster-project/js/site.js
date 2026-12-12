(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- dates ---------- */
  function parse(d) { var p = d.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmt(d, long) {
    return parse(d).toLocaleDateString('en-US', long ? { weekday: 'long', month: 'long', day: 'numeric' } : { weekday: 'short', month: 'short', day: 'numeric' });
  }
  function rangeText(m) {
    if (!m.end) return fmt(m.date);
    var a = parse(m.date), b = parse(m.end);
    return a.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + '\u2013' + b.toLocaleDateString('en-US', { day: 'numeric' });
  }
  var dates = window.PROJECT_DATES || [];
  var today = new Date(); today.setHours(0, 0, 0, 0);

  var line = $('#milestones');
  if (line) {
    dates.filter(function (m) { return m.date; }).forEach(function (m) {
      var li = document.createElement('li');
      var last = parse(m.end || m.date);
      if (last < today) li.className = 'done';
      if (m.due) li.className += ' due';
      var when = document.createElement('span'); when.className = 'when'; when.textContent = rangeText(m);
      var what = document.createElement('span'); what.className = 'what'; what.textContent = m.label;
      li.appendChild(when); li.appendChild(what);
      if (m.note) { var n = document.createElement('span'); n.className = 'note'; n.textContent = m.note; li.appendChild(n); }
      line.appendChild(li);
    });
    if (!line.children.length) { var p = document.createElement('p'); p.className = 'empty'; p.textContent = 'Dates will be posted soon.'; line.parentNode.replaceChild(p, line); }
  }
  $$('[data-date]').forEach(function (el) {
    var m = dates.filter(function (x) { return x.id === el.getAttribute('data-date'); })[0];
    el.textContent = (m && m.date) ? (m.end ? rangeText(m) : fmt(m.date, true)) : 'date to be announced';
  });

  /* ---------- saved checklists (stay in this browser only) ---------- */
  $$('input[type=checkbox][data-save]').forEach(function (cb) {
    var key = 'epp:' + location.pathname + ':' + cb.getAttribute('data-save');
    cb.checked = store(key) === '1';
    cb.addEventListener('change', function () { store(key, cb.checked ? '1' : '0'); });
  });
  var clear = $('#clear-checks');
  if (clear) clear.addEventListener('click', function () {
    $$('input[type=checkbox][data-save]').forEach(function (cb) { cb.checked = false; cb.dispatchEvent(new Event('change')); });
  });

  /* ---------- link safety ---------- */
  function safeUrl(u) {
    try { var x = new URL(u); return x.protocol === 'https:' ? x.href : null; } catch (e) { return null; }
  }

  /* ---------- approved student-suggested sources ---------- */
  var approved = $('#approved');
  var cfg = window.SITE_CONFIG || {};
  function empty(el, msg) { el.innerHTML = ''; var p = document.createElement('p'); p.className = 'empty'; p.textContent = msg; el.appendChild(p); }
  if (approved) {
    var topic = approved.getAttribute('data-topic');
    if (!cfg.SCRIPT_URL) { empty(approved, 'No student-suggested sources yet. Be the first: use the Suggest a source page.'); }
    else {
      fetch(cfg.SCRIPT_URL + (cfg.SCRIPT_URL.indexOf('?') > -1 ? '&' : '?') + 'topic=' + encodeURIComponent(topic))
        .then(function (r) { return r.json(); })
        .then(function (data) {
          var list = (data.sources || []).filter(function (s) { return s.topic === topic && safeUrl(s.url); });
          if (!list.length) { empty(approved, 'No student-suggested sources yet. Be the first: use the Suggest a source page.'); return; }
          var ul = document.createElement('ul'); ul.className = 'sources';
          list.forEach(function (s) {
            var li = document.createElement('li');
            var a = document.createElement('a'); a.href = safeUrl(s.url); a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = String(s.title).slice(0, 140);
            li.appendChild(a);
            [['About', s.description], ['Why a classmate likes it', s.why]].forEach(function (pair) {
              if (pair[1]) { var m = document.createElement('span'); m.className = 'meta'; m.textContent = pair[0] + ': ' + String(pair[1]).slice(0, 320); li.appendChild(m); }
            });
            var r = document.createElement('span'); r.className = 'meta'; r.textContent = 'Still check it with RAAD before you use it.'; li.appendChild(r);
            ul.appendChild(li);
          });
          approved.innerHTML = ''; approved.appendChild(ul);
        })
        .catch(function () { empty(approved, 'Student-suggested sources could not load right now.'); });
    }
  }

  /* ---------- suggest-a-source form ---------- */
  var form = $('#suggest-form');
  if (form) {
    var status = $('#suggest-status'), btn = $('button[type=submit]', form), opened = Date.now();
    function say(msg, err) { status.textContent = msg; status.className = 'status show' + (err ? ' err' : ''); status.focus && status.focus(); }
    if (!cfg.SCRIPT_URL) { btn.disabled = true; say('Source suggestions are not open yet. Check back soon.', true); }
    var pii = /(@|\b\d{3}[\s.\-]?\d{3}[\s.\-]?\d{4}\b|\b\d{5,}\b)/;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(form);
      if (f.get('website')) return;
      if (Date.now() - opened < 4000) { say('Take a moment to read your answers, then send again.', true); return; }
      var title = (f.get('title') || '').trim(), desc = (f.get('description') || '').trim(), why = (f.get('why') || '').trim(), url = safeUrl((f.get('url') || '').trim());
      if (!url) { say('The link must start with https:// and be a real web address.', true); return; }
      if (!title || !desc || !why) { say('Please fill in every box.', true); return; }
      if (pii.test(title + ' ' + desc + ' ' + why)) { say('Please remove any names, email addresses, or phone numbers and any long numbers from your answers.', true); return; }
      if (!f.get('raad')) { say('Check the source with RAAD first, then tick the box.', true); return; }
      btn.disabled = true;
      var body = JSON.stringify({ topic: f.get('topic'), title: title.slice(0, 120), url: url, description: desc.slice(0, 300), why: why.slice(0, 300) });
      fetch(cfg.SCRIPT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body })
        .then(function () { form.reset(); opened = Date.now(); say('Sent. Mr. Ward will look at it. If he approves it, it will show up on that topic page.'); btn.disabled = false; })
        .catch(function () { say('That did not send. Check your connection and try again.', true); btn.disabled = false; });
    });
  }

  /* ---------- RAAD checker ---------- */
  var raad = $('#raad');
  if (raad) {
    var out = $('#raad-result');
    function update() {
      var passed = 0, sets = $$('fieldset', raad);
      sets.forEach(function (fs) {
        var boxes = $$('input', fs), all = boxes.every(function (b) { return b.checked; });
        fs.classList.toggle('pass', all); if (all) passed++;
      });
      if (passed === sets.length) { out.className = 'big ok'; out.textContent = 'All four pass. Add it to your NoodleTools bibliography.'; }
      else { out.className = 'big'; out.textContent = passed + ' of 4 pass. Find a stronger source, or ask Mr. Ward.'; }
    }
    raad.addEventListener('change', update); update();
    $('#raad-reset').addEventListener('click', function () { $$('input', raad).forEach(function (b) { b.checked = false; }); update(); });
  }

  /* ---------- presentation planner ---------- */
  var plan = $('#planner');
  if (plan) {
    var sections = [
      ['Introduction: what is your energy source?', 30],
      ['How it works', 90],
      ['Key advantages', 45],
      ['Key disadvantages', 45],
      ['How much of New York\u2019s electricity it makes', 45],
      ['Fun or historical fact', 30],
      ['Above and beyond: future goals and environmental issues', 0],
      ['Wrap-up', 30]
    ];
    var letters = ['A', 'B', 'C', 'D'];
    var count = $('#speakers'), body = $('tbody', plan), totals = $('#totals'), timeOut = $('#timeout');
    function mmss(s) { return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
    function build() {
      var n = +count.value, cum = 0, totalSec = sections.reduce(function (a, x) { return a + x[1]; }, 0); body.innerHTML = '';
      sections.forEach(function (s, i) {
        var tr = document.createElement('tr');
        var td1 = document.createElement('td'); td1.textContent = s[0]; tr.appendChild(td1);
        var td2 = document.createElement('td'), sel = document.createElement('select');
        sel.setAttribute('aria-label', 'Speaker for ' + s[0]);
        for (var k = 0; k < n; k++) { var o = document.createElement('option'); o.value = k; o.textContent = 'Speaker ' + letters[k]; sel.appendChild(o); }
        sel.value = Math.min(n - 1, Math.floor((cum + s[1] / 2) * n / totalSec)); cum += s[1]; td2.appendChild(sel); tr.appendChild(td2);
        var td3 = document.createElement('td'), inp = document.createElement('input');
        inp.type = 'number'; inp.min = 0; inp.max = 300; inp.step = 5; inp.value = s[1]; inp.setAttribute('aria-label', 'Seconds for ' + s[0]);
        td3.appendChild(inp); td3.appendChild(document.createTextNode(' sec')); tr.appendChild(td3);
        body.appendChild(tr);
      });
      calc();
    }
    function calc() {
      var n = +count.value, per = [], tot = 0;
      for (var k = 0; k < n; k++) per.push(0);
      $$('tr', body).forEach(function (tr) {
        var who = +$('select', tr).value, sec = +$('input', tr).value || 0; per[who] += sec; tot += sec;
      });
      timeOut.className = (tot >= 300 && tot <= 360) ? 'ok' : 'over';
      timeOut.textContent = 'Total ' + mmss(tot) + (tot < 300 ? ' (too short: aim for 5:00 to 6:00)' : tot > 360 ? ' (too long: aim for 5:00 to 6:00)' : ' (right on target)');
      totals.textContent = per.map(function (s, k) { return 'Speaker ' + letters[k] + ': ' + mmss(s); }).join('   ');
    }
    count.addEventListener('change', build); plan.addEventListener('change', calc); plan.addEventListener('input', calc);
    build();
    var pr = $('#print-plan'); if (pr) pr.addEventListener('click', function () { window.print(); });
  }
})();

'use strict';
/* ===== Guided multi-part problems (IDs start with GD-) =====
   One scenario, several parts (like #12 and #14 on the real quiz). Every part is a graded four-choice question.
   The scenario is rebuilt from the same seed for each part, so all parts of one run share the same numbers.
   Each part is also a normal item: it counts toward topic readiness and class difficulty like any other question.
   Rule for authors: build() makes the numbers (it may use random choices); make() must NOT use random choices. */
const GUIDED = {};
function _scn(spec) {
  for (let i = 0; i < 1500; i++) { const st = spec.build(); if (st && spec.parts.every(p => p.make(st))) return st; }
  throw new Error('Could not build guided scenario ' + spec.sid);
}
function GS(spec) {
  GUIDED[spec.sid] = spec; spec.scenario = () => _scn(spec);
  spec.parts.forEach((p, i) => {
    p.key = p.id;
    T(p.id, p.topic, p.prior, spec.title + ', part ' + 'ABCD'[i] + ' (' + p.label + ')', function () {
      const st = _scn(spec), q = p.make(st);
      return { prompt: '<div class="gintro">' + spec.intro(st) + '</div><p><b>Part ' + 'ABCD'[i] + '.</b> ' + q.prompt + '</p>', right: q.right, wrongs: q.wrongs, explain: q.explain, hint: q.hint,
        meta: Object.assign({}, q.meta, { sid: spec.sid, part: i, parts: spec.parts.length, pts: p.pts || 3 }) };
    });
  });
}
const _d1 = x => Number(x).toFixed(1);
const _num = (st, o) => numQ(o);      // numeric part helper

/* ---- 1. Roller coaster hill ---- */
GS({ sid: 'cst', title: 'Roller coaster hill', topics: ['pe', 'cons'],
  build() { return { m: pick([320, 450, 535, 640]), H: pick([60, 80, 90, 100, 120]) }; },
  intro(st) { return '<p>A ' + st.m + ' kg roller coaster car starts from rest at the top of a ' + _d1(st.H) + ' m hill. Assume mechanical energy is conserved.</p>' +
    sceneTrack({ h: st.H, hl: 'h = ' + _d1(st.H) + ' m', v: 'v = 0', l: 'Start' }, { h: st.H / 2, hl: 'h = ' + _d1(st.H / 2) + ' m', v: 'half-way', l: 'Half' }); },
  parts: [
    { id: 'GD-CST-A', topic: 'pe', prior: 35, label: 'PE at the start',
      make(st) { const f = gg => st.m * gg * st.H; return numQ({ n: 3, unit: ' J', right: f(GE), gf: f, prompt: 'What is the car’s potential energy at the start?',
        wrongs: [[st.m * st.H, 'This left out g. PE = m g h.'], [st.m * GE, 'This left out the height. PE = m g h.'], [0.5 * st.m * GE * st.H, 'This is only half. At the start the car is at the full height of the hill.']],
        explain: 'PE = m g h = (' + st.m + ')(9.8)(' + _d1(st.H) + ') = ' + show(f(GE), 3) + ' J.', hint: 'Use PE = m g h with the full height of the hill.' }); } },
    { id: 'GD-CST-B', topic: 'pe', prior: 40, label: 'PE half-way down',
      make(st) { const f = gg => 0.5 * st.m * gg * st.H; return numQ({ n: 3, unit: ' J', right: f(GE), gf: f, prompt: 'What is the car’s potential energy when it is half-way down the hill?',
        wrongs: [[st.m * GE * st.H, 'This is the PE at the top. Half-way down the height is only half as much.'], [0.25 * st.m * GE * st.H, 'PE is proportional to height, not height squared. Half the height gives half the PE.'], [st.m * GE * st.H * 1.5, 'The PE cannot be greater than at the start when the car is going downhill.']],
        explain: 'The height is ' + _d1(st.H / 2) + ' m, so PE = m g h = (' + st.m + ')(9.8)(' + _d1(st.H / 2) + ') = ' + show(f(GE), 3) + ' J.', hint: 'Half-way down means the height is half of the hill’s height.' }); } },
    { id: 'GD-CST-C', topic: 'cons', prior: 50, label: 'KE half-way down',
      make(st) { const f = gg => 0.5 * st.m * gg * st.H; return numQ({ n: 3, unit: ' J', right: f(GE), gf: f, prompt: 'Assuming conservation of mechanical energy, how much kinetic energy does the car have half-way down the hill?',
        wrongs: [[st.m * GE * st.H, 'This is ALL of the starting energy. Half-way down, only half of it has become KE.'], [0.25 * st.m * GE * st.H, 'Half of the PE has become KE. That is one half of the total, not one quarter.'], [0, 'The car is moving, so it has KE. It was at rest only at the top.']],
        explain: 'Total energy = PE at the start = m g H. Half-way down the PE is half as big, so the KE is the other half: ' + show(f(GE), 3) + ' J.', hint: 'KE_i + PE_i = KE_f + PE_f. At the start KE = 0.' }); } },
    { id: 'GD-CST-D', topic: 'cons', prior: 60, label: 'velocity at the bottom',
      make(st) { const f = gg => Math.sqrt(2 * gg * st.H); return numQ({ n: 3, unit: ' m/s', right: f(GE), gf: f, prompt: 'What is the car’s velocity at the bottom of the hill?',
        wrongs: [[2 * GE * st.H, 'This is v², not v. Take the square root.'], [Math.sqrt(GE * st.H), 'This left out the 2. From m g H = ½ m v² you get v = √(2 g H).'], [GE * st.H / 2, 'Do not forget the square root: v² = 2 g H.']],
        explain: 'At the bottom all the PE is KE: m g H = ½ m v². The mass cancels, so v = √(2 g H) = √(2 × 9.8 × ' + _d1(st.H) + ') = ' + show(f(GE), 3) + ' m/s.', hint: 'Set PE at the top equal to KE at the bottom. The mass cancels.' }); } }
  ],
  model(st) { const PE = st.m * GE * st.H;
    return ['<b>A.</b> PE = m g h = (' + st.m + ' kg)(9.8 m/s²)(' + _d1(st.H) + ' m) = <b>' + show(PE, 3) + ' J</b>',
      '<b>B.</b> PE = m g h = (' + st.m + ')(9.8)(' + _d1(st.H / 2) + ') = <b>' + show(PE / 2, 3) + ' J</b>',
      '<b>C.</b> KE<sub>i</sub> + PE<sub>i</sub> = KE<sub>f</sub> + PE<sub>f</sub>: 0 + ' + show(PE, 3) + ' = KE + ' + show(PE / 2, 3) + ', so KE = <b>' + show(PE / 2, 3) + ' J</b>',
      '<b>D.</b> m g H = ½ m v², so v = √(2 g H) = √(2 × 9.8 × ' + _d1(st.H) + ') = <b>' + show(Math.sqrt(2 * GE * st.H), 3) + ' m/s</b>',
      '<i>Answers have 3 significant figures because the mass has 3 and the height has 3 or more. Always label the unit.</i>']; }
});

/* ---- 2. Diver ---- */
GS({ sid: 'div', title: 'The diver', topics: ['pe', 'cons', 'ke'],
  build() { const m = pick([48, 54, 58, 62, 66]), h = pick([3.0, 4.0, 5.0]), vmax = Math.sqrt(2 * GE * h), vm = Math.round(vmax * pick([1.2, 1.3, 1.4]));
    const KE = 0.5 * m * vm * vm, PE = m * GE * h;
    if (KE < 1.15 * PE || sig(PE, 2) !== sig(m * 9.81 * h, 2) || sig(KE, 2) === sig(PE, 2)) return null;
    return { m: m, h: h, vm: vm, KE: KE, PE: PE, vmax: vmax }; },
  intro(st) { return '<p>A diver with a mass of ' + st.m + ' kg climbs onto a diving board that is ' + _d1(st.h) + ' m above the pool and dives off from rest. Ignore air resistance.</p>' +
    sceneVertical('down', [{ l: 'Board', h: st.h, t1: 'height = ' + _d1(st.h) + ' m', t2: 'v = 0' }, { l: 'Water', h: 0, t1: 'height = 0 m' }]); },
  parts: [
    { id: 'GD-DIV-A', topic: 'pe', prior: 35, label: 'PE on the board',
      make(st) { const f = gg => st.m * gg * st.h; return numQ({ n: 2, unit: ' J', right: f(GE), gf: f, prompt: 'Calculate the diver’s potential energy on top of the board.',
        wrongs: [[st.m * st.h, 'This left out g. PE = m g h.'], [0.5 * st.m * GE * st.h, 'The ½ belongs to KE. PE = m g h has no ½.'], [st.m * GE, 'This left out the height. PE = m g h.']],
        explain: 'PE = m g h = (' + st.m + ')(9.8)(' + _d1(st.h) + ') = ' + show(f(GE), 2) + ' J.', hint: 'PE = m g h.' }); } },
    { id: 'GD-DIV-B', topic: 'cons', prior: 60, label: 'velocity before the water',
      make(st) { const f = gg => Math.sqrt(2 * gg * st.h); return numQ({ n: 2, unit: ' m/s', right: f(GE), gf: f, prompt: 'Calculate the diver’s velocity right before she hits the water. (The formula sheet has no conservation formula: set the PE at the top equal to the KE at the bottom.)',
        wrongs: [[2 * GE * st.h, 'This is v², not v. Take the square root.'], [Math.sqrt(GE * st.h), 'This left out the 2. m g h = ½ m v² gives v = √(2 g h).'], [Math.sqrt(2 * GE * st.h) * 2, 'This doubled the right answer. Check the algebra: v² = 2 g h, so v = √(2 g h).']],
        explain: 'm g h = ½ m v², so v = √(2 g h) = √(2 × 9.8 × ' + _d1(st.h) + ') = ' + show(f(GE), 2) + ' m/s. The ' + st.m + ' kg cancels.', hint: 'PE at the top = KE at the bottom. The mass cancels.' }); } },
    { id: 'GD-DIV-C', topic: 'ke', prior: 35, label: 'KE from a measured velocity',
      make(st) { return numQ({ n: 2, unit: ' J', right: st.KE, prompt: 'The diver’s velocity just before entering the water is mistakenly measured to be ' + _d1(st.vm) + ' m/s. Calculate her kinetic energy based on that measured velocity.',
        wrongs: [[st.m * st.vm * st.vm, 'This left out the ½. KE = ½ m v².'], [0.5 * st.m * st.vm, 'The velocity must be squared. KE = ½ m v².'], [st.PE, 'This is the PE on the board, not the KE from the measured velocity.']],
        explain: 'KE = ½ m v² = ½ (' + st.m + ')(' + _d1(st.vm) + ')² = ' + show(st.KE, 2) + ' J.', hint: 'KE = ½ m v². Square the velocity first.' }); } },
    { id: 'GD-DIV-D', topic: 'cons', prior: 65, pts: 2, label: 'why the measurement is wrong',
      make(st) { const k = show(st.KE, 2), p = show(st.PE, 2); return { prompt: 'Which statement explains why the kinetic energy from part C cannot be correct, proving the measured velocity was recorded wrong?',
        right: 'The KE (' + k + ' J) is greater than the PE she started with (' + p + ' J). Energy cannot be created, so she cannot hit the water this fast.',
        wrongs: [['The KE (' + k + ' J) is greater than the PE she started with (' + p + ' J), which is fine because the diver also gains energy by jumping.', 'She dives from rest, so the only energy she has is the PE at the top.'], ['The KE and the PE must be exactly equal at the water, and they are not, so the measurement is wrong.', 'With air resistance the KE can be a little less than the PE. It can never be more.'], ['Kinetic energy must always be smaller than ' + p + ' J no matter what the velocity is.', 'The KE depends on the velocity. It simply cannot exceed the starting PE in a real dive.']],
        explain: 'At the bottom, KE can be at most the starting PE (' + p + ' J). The measured velocity gives ' + k + ' J, which is more, so it must be a recording error. The most it could be is about ' + show(st.vmax, 2) + ' m/s.', hint: 'Compare the KE from part C with the PE from part A.' }; } }
  ],
  model(st) { return ['<b>A.</b> PE = m g h = (' + st.m + ')(9.8)(' + _d1(st.h) + ') = <b>' + show(st.PE, 2) + ' J</b>',
    '<b>B.</b> m g h = ½ m v², so v = √(2 g h) = √(2 × 9.8 × ' + _d1(st.h) + ') = <b>' + show(st.vmax, 2) + ' m/s</b>',
    '<b>C.</b> KE = ½ m v² = ½ (' + st.m + ')(' + _d1(st.vm) + ')² = <b>' + show(st.KE, 2) + ' J</b>',
    '<b>D.</b> The KE (' + show(st.KE, 2) + ' J) is greater than the PE she started with (' + show(st.PE, 2) + ' J). A diver cannot end with more energy than she started with, so the measured velocity must be wrong.',
    '<i>Two significant figures, because the board height has 2. Always label the unit.</i>']; }
});

/* ---- 3. Weightlifter ---- */
GS({ sid: 'lft', title: 'The bench press', topics: ['work', 'pe', 'power'],
  build() { const F = pick([440, 540, 640, 780]), d = pick([0.50, 0.60, 0.75, 0.78, 0.85]), t = pick([1.2, 1.5, 2.0, 2.5]), W = sig(F * d, 2);
    if (Math.abs(F * d - W) / W > 0.005 && Math.abs(F * d * 100 % 1) < 0.5 && false) return null;
    return { F: F, d: d, t: t, W: W, P: W / t }; },
  intro(st) { return '<p>A weightlifter bench-presses a ' + st.F + ' N barbell straight up ' + fmt(st.d, 2) + ' m in ' + _d1(st.t) + ' s, at a constant velocity.</p>'; },
  parts: [
    { id: 'GD-LFT-A', topic: 'work', prior: 30, label: 'work on the bar',
      make(st) { return numQ({ n: 2, unit: ' J', right: st.F * st.d, prompt: 'Determine how much work the weightlifter does on the barbell.',
        wrongs: [[st.F / st.d, 'Work is force times distance, not force divided by distance.'], [st.F + st.d, 'Force and distance are multiplied, not added.'], [st.F * st.d * 9.8, 'The ' + st.F + ' N is already a force (a weight), so g is already included.']],
        explain: 'W = F d = (' + st.F + ' N)(' + fmt(st.d, 2) + ' m) = ' + show(st.F * st.d, 2) + ' J.', hint: 'Work = force × distance. The lifting force equals the weight.' }); } },
    { id: 'GD-LFT-B', topic: 'pe', prior: 35, label: 'PE gained by the bar',
      make(st) { return numQ({ n: 2, unit: ' J', right: st.F * st.d, prompt: 'How much gravitational potential energy does the barbell gain?',
        wrongs: [[st.F * st.d / 2, 'There is no ½ in PE = m g h. Weight × height is the PE gained.'], [st.F * st.d * 9.8, 'The weight is already m g, so do not multiply by 9.8 again.'], [st.F / st.d, 'PE = weight × height. Multiply, do not divide.']],
        explain: 'PE = weight × height = (' + st.F + ' N)(' + fmt(st.d, 2) + ' m) = ' + show(st.F * st.d, 2) + ' J. It equals the work done, because the work became potential energy.', hint: 'The weight is m g. So PE gained = weight × height.' }); } },
    { id: 'GD-LFT-C', topic: 'power', prior: 40, label: 'power of the lift',
      make(st) { return numQ({ n: 2, unit: ' W', right: st.P, prompt: 'What is the weightlifter’s average power during the lift? (Use the work from part A.)',
        wrongs: [[st.W * st.t, 'Power is work divided by time, not multiplied.'], [st.t / st.W, 'This is upside down. P = W ÷ t.'], [st.W, 'This is the work in joules. Divide by the time to get power in watts.']],
        explain: 'P = W ÷ t = ' + show(st.W, 2) + ' J ÷ ' + _d1(st.t) + ' s = ' + show(st.P, 2) + ' W.', hint: 'Power = work ÷ time.' }); } },
    { id: 'GD-LFT-D', topic: 'power', prior: 45, pts: 2, label: 'twice as long',
      make(st) { return numQ({ n: 2, unit: ' W', right: st.P / 2, prompt: 'A second lifter presses the same bar the same distance, but takes twice as long. What is the second lifter’s power?',
        wrongs: [[st.P, 'The work is the same, but the time is doubled, so the power changes.'], [st.P * 2, 'More time means LESS power, not more.'], [st.P / 4, 'The time doubled, so the power is cut in half, not to a quarter.']],
        explain: 'The work is the same (' + show(st.W, 2) + ' J). With twice the time, P = W ÷ (2t) = ' + show(st.P / 2, 2) + ' W, which is half the first lifter’s power.', hint: 'Same work, double the time. What happens to W ÷ t?' }); } }
  ],
  model(st) { return ['<b>A.</b> W = F d = (' + st.F + ' N)(' + fmt(st.d, 2) + ' m) = <b>' + show(st.F * st.d, 2) + ' J</b>',
    '<b>B.</b> PE gained = weight × height = ' + st.F + ' N × ' + fmt(st.d, 2) + ' m = <b>' + show(st.F * st.d, 2) + ' J</b> (the work became PE)',
    '<b>C.</b> P = W ÷ t = ' + show(st.W, 2) + ' J ÷ ' + _d1(st.t) + ' s = <b>' + show(st.P, 2) + ' W</b>',
    '<b>D.</b> Same work, double the time: P = ' + show(st.W, 2) + ' ÷ ' + _d1(2 * st.t) + ' = <b>' + show(st.P / 2, 2) + ' W</b>',
    '<i>The weight is already a force in newtons, so you do not multiply by g. Two significant figures, and always label the unit.</i>']; }
});

/* ---- 4. Ramp ---- */
GS({ sid: 'rmp', title: 'The loading ramp', topics: ['mach', 'work'],
  build() { const W = pick([200, 300, 400, 500, 600, 800]), h = pick([0.5, 1.0, 1.5, 2.0]), L = pick([3.0, 4.0, 5.0, 6.0, 8.0]), F = pick([40, 50, 60, 80, 100, 120, 150, 200, 250]), eff = 100 * W * h / (F * L);
    if (eff < 30 || eff > 90) return null; return { W: W, h: h, L: L, F: F, eff: eff }; },
  intro(st) { return '<p>A worker pushes a ' + st.W + ' N crate up a ramp that is ' + _d1(st.L) + ' m long and raises the crate ' + _d1(st.h) + ' m. The push along the ramp is ' + st.F + ' N.</p>'; },
  parts: [
    { id: 'GD-RMP-A', topic: 'mach', prior: 40, label: 'work output',
      make(st) { return numQ({ n: 2, unit: ' J', right: st.W * st.h, prompt: 'What is the work OUTPUT of the ramp (the work done on the crate by lifting it)?',
        wrongs: [[st.F * st.L, 'This is the work INPUT: the push times the length of the ramp.'], [st.W * st.L, 'The crate is lifted only ' + _d1(st.h) + ' m. The ramp’s length is not the height.'], [st.W / st.h, 'Work is force times distance, not force divided by distance.']],
        explain: 'Work output = weight × height = ' + st.W + ' × ' + _d1(st.h) + ' = ' + show(st.W * st.h, 2) + ' J.', hint: 'Output = the work needed to raise the crate: weight × height.' }); } },
    { id: 'GD-RMP-B', topic: 'work', prior: 40, label: 'work input',
      make(st) { return numQ({ n: 2, unit: ' J', right: st.F * st.L, prompt: 'What is the work INPUT (the work the worker does pushing along the ramp)?',
        wrongs: [[st.W * st.h, 'This is the work OUTPUT. The input is the push times the ramp’s length.'], [st.F * st.h, 'The worker pushes along the whole ramp (' + _d1(st.L) + ' m), not just the ' + _d1(st.h) + ' m of height.'], [st.F + st.L, 'Force and distance are multiplied, not added.']],
        explain: 'Work input = force × distance = ' + st.F + ' N × ' + _d1(st.L) + ' m = ' + show(st.F * st.L, 2) + ' J.', hint: 'Input = applied push × the length of the ramp.' }); } },
    { id: 'GD-RMP-C', topic: 'eff', prior: 50, label: 'efficiency',
      make(st) { return numQ({ n: 2, unit: '%', right: st.eff, prompt: 'What is the efficiency of the ramp?',
        wrongs: [[100 * st.F * st.L / (st.W * st.h), 'This is flipped. Efficiency = output ÷ input, always under 100%.'], [100 - st.eff, 'This is the percent that was lost, not the efficiency.'], [100 * st.F / st.W, 'Comparing forces is not efficiency. Compare the work: output ÷ input.']],
        explain: 'Efficiency = (output ÷ input) × 100 = (' + show(st.W * st.h, 2) + ' ÷ ' + show(st.F * st.L, 2) + ') × 100 = ' + show(st.eff, 2) + '%.', hint: 'Use your answers from parts A and B.' }); } },
    { id: 'GD-RMP-D', topic: 'mach', prior: 35, pts: 2, label: 'why input is bigger',
      make(st) { return { prompt: 'Why is the work input greater than the work output?', right: 'Friction between the crate and the ramp changes some of the input work into thermal energy',
        wrongs: [['The ramp destroys some of the energy', 'Energy is never destroyed. It changes form.'], ['The crate gains weight as it goes up the ramp', 'The crate’s weight does not change on a ramp.'], ['The ramp creates extra work from the worker’s push', 'Machines cannot create work or energy.']],
        explain: 'Work out is always less than work in because friction and other losses turn some of the input into thermal energy.', hint: 'Where does the “lost” energy go?' }; } }
  ],
  model(st) { return ['<b>A.</b> Work output = weight × height = ' + st.W + ' N × ' + _d1(st.h) + ' m = <b>' + show(st.W * st.h, 2) + ' J</b>',
    '<b>B.</b> Work input = force × distance = ' + st.F + ' N × ' + _d1(st.L) + ' m = <b>' + show(st.F * st.L, 2) + ' J</b>',
    '<b>C.</b> Efficiency = (output ÷ input) × 100 = (' + show(st.W * st.h, 2) + ' ÷ ' + show(st.F * st.L, 2) + ') × 100 = <b>' + show(st.eff, 2) + '%</b>',
    '<b>D.</b> Friction turns some of the work input into thermal energy, so the output is always less than the input.']; }
});

/* ---- 5. Ball thrown straight up ---- */
GS({ sid: 'up', title: 'Ball thrown straight up', topics: ['ke', 'cons'],
  build() { return { m: pick([0.50, 1.0, 2.0]), v0: pick([12, 15, 18, 20]) }; },
  intro(st) { return '<p>A ' + fmt(st.m, 2) + ' kg ball is thrown straight up from the ground at ' + _d1(st.v0) + ' m/s. Ignore air resistance.</p>' +
    sceneVertical('up', [{ l: 'Top', h: st.v0 * st.v0 / (2 * GE), t1: 'highest point', t2: 'v = 0' }, { l: 'Launch', h: 0, t1: 'v = ' + _d1(st.v0) + ' m/s', t2: 'height = 0 m' }]); },
  parts: [
    { id: 'GD-UP-A', topic: 'ke', prior: 30, label: 'KE at launch',
      make(st) { return numQ({ n: 2, unit: ' J', right: 0.5 * st.m * st.v0 * st.v0, prompt: 'What is the ball’s kinetic energy at launch?',
        wrongs: [[st.m * st.v0 * st.v0, 'This left out the ½. KE = ½ m v².'], [0.5 * st.m * st.v0, 'The velocity must be squared.'], [st.m * GE * st.v0, 'This mixes up the PE formula. The ball is moving, so use KE = ½ m v².']],
        explain: 'KE = ½ m v² = ½ (' + fmt(st.m, 2) + ')(' + _d1(st.v0) + ')² = ' + show(0.5 * st.m * st.v0 * st.v0, 2) + ' J.', hint: 'KE = ½ m v².' }); } },
    { id: 'GD-UP-B', topic: 'cons', prior: 55, label: 'PE at the top',
      make(st) { return numQ({ n: 2, unit: ' J', right: 0.5 * st.m * st.v0 * st.v0, prompt: 'What is the ball’s gravitational potential energy at its highest point? (You do not need the height.)',
        wrongs: [[st.m * st.v0, 'This is mass times velocity, which is not an energy.'], [0.5 * st.m * st.v0, 'The velocity must be squared to get an energy.'], [st.m * st.v0 * st.v0, 'This left out the ½. The starting KE is ½ m v².']],
        explain: 'At the top the ball stops for an instant, so all its mechanical energy is PE. That equals the launch KE: ' + show(0.5 * st.m * st.v0 * st.v0, 2) + ' J.', hint: 'At the top KE = 0. Where did the launch energy go?' }); } },
    { id: 'GD-UP-C', topic: 'cons', prior: 55, label: 'maximum height',
      make(st) { const f = gg => st.v0 * st.v0 / (2 * gg); return numQ({ n: 2, unit: ' m', right: f(GE), gf: f, prompt: 'How high does the ball go?',
        wrongs: [[st.v0 * st.v0 / GE, 'This left out the 2. ½ m v² = m g h gives h = v² ÷ (2 g).'], [st.v0 / (2 * GE), 'The velocity must be squared.'], [2 * st.v0 * st.v0 / GE, 'The 2 belongs in the denominator.']],
        explain: '½ m v² = m g h, so h = v² ÷ (2 g) = ' + _d1(st.v0) + '² ÷ 19.6 = ' + show(f(GE), 2) + ' m.', hint: 'All of the launch KE becomes PE at the top.' }); } },
    { id: 'GD-UP-D', topic: 'cons', prior: 75, pts: 2, label: 'velocity half-way up',
      make(st) { const v = st.v0 / Math.SQRT2; return numQ({ n: 2, unit: ' m/s', right: v, prompt: 'What is the ball’s velocity when it is half-way up to its highest point?',
        wrongs: [[st.v0 / 2, 'Half the height does not mean half the velocity. Half the height means half the ENERGY is still KE, and KE depends on v².'], [0.866 * st.v0, 'This would mean the KE is three-quarters of the start. At half the height, half the KE is left.'], [st.v0 * 0.25, 'This is far too small. Half of the launch KE is still left, so the ball is still moving fast.']],
        explain: 'At half the height, half of the energy is still KE: ½ m v² = ½ (½ m v₀²), so v = v₀ ÷ √2 = ' + show(v, 2) + ' m/s.', hint: 'At half the height, half of the energy is PE and half is KE.' }); } }
  ],
  model(st) { const KE = 0.5 * st.m * st.v0 * st.v0;
    return ['<b>A.</b> KE = ½ m v² = ½ (' + fmt(st.m, 2) + ')(' + _d1(st.v0) + ')² = <b>' + show(KE, 2) + ' J</b>',
      '<b>B.</b> At the top v = 0, so all the energy is PE: <b>' + show(KE, 2) + ' J</b>',
      '<b>C.</b> m g h = ½ m v², so h = v² ÷ (2 g) = ' + _d1(st.v0) + '² ÷ (2 × 9.8) = <b>' + show(st.v0 * st.v0 / (2 * GE), 2) + ' m</b>',
      '<b>D.</b> At half the height, half the energy is KE: v = v₀ ÷ √2 = <b>' + show(st.v0 / Math.SQRT2, 2) + ' m/s</b>']; }
});

/* ---- 6. Stairs ---- */
GS({ sid: 'str', title: 'Racing up the stairs', topics: ['work', 'power'],
  build() { const m = pick([45, 55, 65, 72]), h = pick([3.0, 4.0, 5.0, 6.0]), t = pick([3.0, 5.0, 6.0, 8.0]), W = sig(m * GE * h, 2);
    if (sig(m * 9.81 * h, 2) !== W) return null; return { m: m, h: h, t: t, W: W, P: W / t }; },
  intro(st) { return '<p>A ' + st.m + ' kg student runs up a staircase that rises ' + _d1(st.h) + ' m. It takes ' + _d1(st.t) + ' s.</p>'; },
  parts: [
    { id: 'GD-STR-A', topic: 'work', prior: 45, label: 'work against gravity',
      make(st) { return numQ({ n: 2, unit: ' J', right: st.W, prompt: 'How much work does the student do against gravity climbing the stairs?',
        wrongs: [[st.m * st.h, 'This left out g. The force that lifts the student is the weight, m g.'], [st.m * GE * st.h * st.t, 'The time is not part of the work. Work = (m g) × h.'], [st.m * GE, 'This is the weight (a force). Multiply by the height to get work.']],
        explain: 'W = F d = (m g) h = (' + st.m + ')(9.8)(' + _d1(st.h) + ') = ' + show(st.W, 2) + ' J.', hint: 'Work = weight × height.' }); } },
    { id: 'GD-STR-B', topic: 'power', prior: 45, label: 'power',
      make(st) { return numQ({ n: 2, unit: ' W', right: st.P, prompt: 'What is the student’s average power? (Use the work from part A.)',
        wrongs: [[st.W * st.t, 'Power is work divided by time, not multiplied.'], [st.W, 'This is the work in joules. Divide by the time to get watts.'], [st.t / st.W, 'This is upside down. P = W ÷ t.']],
        explain: 'P = W ÷ t = ' + show(st.W, 2) + ' ÷ ' + _d1(st.t) + ' = ' + show(st.P, 2) + ' W.', hint: 'Power = work ÷ time.' }); } },
    { id: 'GD-STR-C', topic: 'work', prior: 40, label: 'a slower student',
      make(st) { return numQ({ n: 2, unit: ' J', right: st.W, prompt: 'A second student with the same mass climbs the same stairs in twice the time. How much work does that student do?',
        wrongs: [[st.W / 2, 'The work does not depend on the time. It is still m g h.'], [st.W * 2, 'The work does not depend on the time. It is still m g h.'], [st.W / 4, 'The work is the same, because the weight and the height are the same.']],
        explain: 'Work = m g h depends only on the weight and the height, not on the time. It is the same ' + show(st.W, 2) + ' J.', hint: 'Does work depend on time?' }); } },
    { id: 'GD-STR-D', topic: 'power', prior: 45, pts: 2, label: 'the slower student’s power',
      make(st) { return numQ({ n: 2, unit: ' W', right: st.P / 2, prompt: 'What is the slower student’s power?',
        wrongs: [[st.P, 'The work is the same, but the time is doubled, so the power is different.'], [st.P * 2, 'More time means less power, not more.'], [st.P / 4, 'The time doubled, so the power is cut in half, not to a quarter.']],
        explain: 'P = W ÷ (2t) = ' + show(st.W, 2) + ' ÷ ' + _d1(2 * st.t) + ' = ' + show(st.P / 2, 2) + ' W, half the first student’s power.', hint: 'Same work, double the time.' }); } }
  ],
  model(st) { return ['<b>A.</b> W = (m g) h = (' + st.m + ')(9.8)(' + _d1(st.h) + ') = <b>' + show(st.W, 2) + ' J</b>',
    '<b>B.</b> P = W ÷ t = ' + show(st.W, 2) + ' ÷ ' + _d1(st.t) + ' = <b>' + show(st.P, 2) + ' W</b>',
    '<b>C.</b> The work is the same: <b>' + show(st.W, 2) + ' J</b>',
    '<b>D.</b> P = ' + show(st.W, 2) + ' ÷ ' + _d1(2 * st.t) + ' = <b>' + show(st.P / 2, 2) + ' W</b>, half as much power']; }
});

/* ---- what the engine needs to know ---- */
UNIT.guided = Object.keys(GUIDED).map(sid => ({ sid: sid, title: GUIDED[sid].title, topics: GUIDED[sid].topics, parts: GUIDED[sid].parts.map(p => p.id) }));
UNIT.mock = {
  minutes: 25,
  mcTopics: ['what', 'pe', 'ke', 'cons', 'cons', 'work', 'power', 'eff'],       // Part I: 8 multiple-choice, one random item per slot
  tfKeys: ['QT-F01', 'QT-F02', 'QT-F03', 'QT-F04', 'QT-F05', 'QT-F06', 'QT-F07', 'QT-F08', 'QT-F09', 'QT-F10'],   // Part I: 3 of these (true/false with a reason)
  partII: [['cst', 'up'], ['div', 'rmp'], ['lft', 'str']]                         // Part II: one scenario from each pair
};

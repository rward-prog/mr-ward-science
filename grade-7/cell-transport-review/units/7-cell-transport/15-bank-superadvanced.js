'use strict';
/* ===== Super Advanced (high school and college level). Tracked separately. IDs start with SA- ===== */
F('SA-F01', 'sadv', 70, 'Each cycle of the sodium-potassium pump, using one ATP, moves', '3 Na\u207a out of the cell and 2 K\u207a into the cell',
  [['2 Na\u207a out of the cell and 3 K\u207a into the cell', 'The numbers are swapped: it is 3 sodium out and 2 potassium in.'], ['3 Na\u207a into the cell and 2 K\u207a out of the cell', 'The pump sends sodium out and potassium in.'], ['1 Na\u207a out and 1 K\u207a in', 'The pump is not 1 to 1. It moves 3 sodium for every 2 potassium.']],
  'The pump moves 3 Na\u207a out and 2 K\u207a in per ATP. That leaves the inside slightly more negative.');
F('SA-F02', 'sadv', 80, 'Intestinal cells take in glucose along with Na\u207a, using the Na\u207a gradient that the sodium-potassium pump built. This is called', 'secondary active transport',
  [['facilitated diffusion, because a carrier protein is used', 'It goes against the glucose gradient by borrowing energy from the sodium gradient, so it is not passive.'], ['osmosis, because water follows the glucose', 'Osmosis moves water. This is a protein moving glucose and sodium together.'], ['simple diffusion through the bilayer', 'Glucose is too big and polar for that.']],
  'Secondary active transport uses an existing gradient (made with ATP elsewhere) to move another molecule.');
F('SA-F03', 'sadv', 85, 'Red blood cells are placed in a 300 mOsm solution made of urea, which crosses the membrane easily. What happens?', 'The cells swell and may burst, because urea enters and water follows',
  [['Nothing, because 300 mOsm matches the inside of the cell', 'Tonicity depends on solutes that cannot cross. Urea crosses, so it does not hold water in the cell.'], ['The cells shrink, because the solution is hypertonic', 'Urea moves in with the gradient, and then water follows it in.'], ['The cells stay the same size because water cannot cross', 'Water will always cross the membrane.']],
  'Isosmotic is not the same as isotonic. Only solutes that cannot cross the membrane decide the tonicity.');
F('SA-F04', 'sadv', 65, 'Which change would speed up diffusion across a membrane the most?', 'Increasing the surface area, like the small intestine’s folds',
  [['Making the membrane thicker so it is much stronger', 'A thicker membrane makes the particles travel farther, so diffusion slows.'], ['Reducing the concentration difference between the sides', 'A smaller concentration difference makes diffusion slower.'], ['Cooling the cells so the particles slow down', 'Colder particles move slower, so diffusion slows.']],
  'Fick’s law: the rate grows with surface area and concentration difference, and shrinks with membrane thickness.');
F('SA-F05', 'sadv', 80, 'Osmotic pressure is best described as', 'the pressure needed to stop water from moving in by osmosis',
  [['the pressure of the particles hitting the walls of a container', 'That is gas pressure. Osmotic pressure is about stopping osmosis.'], ['the pressure that builds up inside the cell nucleus', 'Osmotic pressure is about the movement of water across a membrane.'], ['the force a protein pump uses to move ions across', 'A pump uses ATP. Osmotic pressure describes how strongly water is drawn toward solutes.']],
  'The more solute in a solution, the more pressure it takes to hold back the water that osmosis pulls in.');
F('SA-F06', 'sadv', 85, 'A plant cell in a hypotonic solution takes in water until net movement stops, even though the solution still has fewer solutes. Why does it stop?', 'Turgor pressure rises until the cell’s water potential equals the solution’s',
  [['The cell uses ATP to push the water back out of the cell', 'Osmosis is passive. The wall’s pressure stops it.'], ['The cell membrane closes to water once the cell is completely full', 'The membrane stays permeable. The pressure balances the osmosis.'], ['The solutes inside leak out until both sides match exactly', 'The solutes cannot cross the membrane. The pressure rises instead.']],
  'Water potential is solute potential plus pressure potential. Pressure from the wall balances the pull of the solutes.');
F('SA-F07', 'sadv', 75, 'Cells take in cholesterol-carrying particles by receptor-mediated endocytosis. What makes this process specific?', 'The particle binds to receptors, which makes the membrane form a vesicle',
  [['Any large particle is taken in as it bumps into the cell', 'That would be nonspecific. Receptor-mediated endocytosis needs binding.'], ['The cell uses osmosis to pull the particles in', 'Osmosis moves water. This is active vesicle transport.'], ['The particles diffuse through the phospholipid bilayer', 'They are too big and polar for that.']],
  'Receptors on the membrane bind specific molecules, then the membrane pinches in to form a vesicle.');
F('SA-F08', 'sadv', 85, 'The inside of a typical animal cell is about −70 mV compared to the outside. What is the main reason?', 'K⁺ leaks out through channels, leaving negative charge inside',
  [['Na⁺ leaks in faster than K⁺ leaks out of the cell', 'That would make the inside more positive.'], ['The cell wall traps negative charges inside the cell', 'Animal cells have no cell wall. The charge comes from ion movement.'], ['Water is polar, so its movement makes the inside negative', 'Water moving does not set the charge. Ions do.']],
  'The pump builds a K⁺ gradient, and potassium leaking out leaves the inside more negative.');
F('SA-F09', 'sadv', 60, 'Exocytosis differs from endocytosis because in exocytosis', 'a vesicle fuses with the membrane and releases its contents outside',
  [['the cell surrounds and consumes something from outside', 'That is endocytosis.'], ['water moves out of the cell by osmosis alone', 'That is osmosis, a passive process.'], ['no energy is used by the cell at any point', 'Both endocytosis and exocytosis use energy.']],
  'Endocytosis brings things in. Exocytosis sends them out. Both are active transport.');
F('SA-F10', 'sadv', 80, 'The rate of facilitated diffusion levels off as the concentration gets higher. Why?', 'All the carrier proteins are busy, so the rate cannot rise',
  [['The cell has run out of ATP to power the carriers', 'Facilitated diffusion does not use ATP.'], ['The particles stop moving once the concentration gets high', 'Particles never stop moving. The carriers are the limit.'], ['Diffusion always levels off at exactly the same rate', 'Simple diffusion keeps rising with concentration. Carriers can saturate.']],
  'There are only so many carrier proteins, and each one can only move one particle at a time. This is called saturation.');
F('SA-F11', 'sadv', 70, 'In dialysis, fresh dialysis fluid is continuously pumped along one side of a membrane, with no urea in it. Why?', 'It keeps the gradient steep, so urea keeps diffusing out of the blood',
  [['It makes the blood hypotonic so the cells can recover', 'Dialysis is about moving waste with its gradient, not changing tonicity.'], ['It gives the blood cells energy to pump urea outward', 'Urea moves by diffusion with the gradient. No cell energy is used.'], ['It stops water from crossing the membrane during treatment', 'The goal is to keep urea moving out.']],
  'Fresh fluid keeps the urea concentration low outside, so diffusion never reaches equilibrium.');
const SALTS = [['NaCl', 2], ['KCl', 2], ['CaCl\u2082', 3], ['MgCl\u2082', 3], ['glucose', 1], ['sucrose', 1]];
T('SA-T1', 'sadv', 70, 'Osmolarity of a solution', function () {
  for (let g = 0; g < 300; g++) {
    const s = pick(SALTS), M = pick([50, 100, 150, 200, 250, 300]), right = s[1] * M;
    const pool = [M, 2 * M, 3 * M, M / 2, 4 * M].filter(v => v !== right);
    const w = shuffle(pool).slice(0, 3);
    if (w.length < 3) continue;
    return { prompt: 'What is the osmolarity (mOsm/L) of a ' + M + ' mM ' + s[0] + ' solution? Osmolarity counts every dissolved particle.', right: right + ' mOsm/L',
      wrongs: w.map(v => [v + ' mOsm/L', v === M ? 'That treats each formula unit as one particle. ' + s[0] + ' makes ' + s[1] + (s[1] === 1 ? ' particle' : ' particles') + ' when it dissolves.' : 'That does not match ' + s[1] + (s[1] === 1 ? ' particle' : ' particles') + ' per formula unit of ' + s[0] + '.']),
      explain: 'Osmolarity = i \u00d7 molarity. ' + s[0] + ' gives i = ' + s[1] + ', so ' + s[1] + ' \u00d7 ' + M + ' = ' + right + ' mOsm/L.', meta: { name: s[0], i: s[1], M: M, ans: right } };
  }
  throw new Error('SA-T1');
});
T('SA-T2', 'sadv', 80, 'Tonicity from osmolarity', function () {
  const s = pick(SALTS.filter(x => x[0] !== 'glucose')), M = pick([50, 75, 100, 150, 200, 300]), osm = s[1] * M, cell = 300;
  const r = osm < cell ? 'hypotonic' : osm > cell ? 'hypertonic' : 'isotonic';
  const wr = ['hypotonic', 'hypertonic', 'isotonic'].filter(x => x !== r).map(x => [C(x), 'The solution is ' + osm + ' mOsm/L and the cell is ' + cell + ' mOsm/L, so it is ' + r + ', not ' + x + '.']);
  wr.push(['Cannot tell, because osmolarity is not tonicity', 'Here ' + s[0] + ' cannot cross the membrane, so its osmolarity decides the tonicity.']);
  return { prompt: 'A cell has an osmolarity of 300 mOsm/L. ' + s[0] + ' cannot cross its membrane. The cell is placed in ' + M + ' mM ' + s[0] + '. The solution is ___ to the cell.', right: C(r), wrongs: wr,
    explain: s[0] + ' makes ' + s[1] + ' particles, so ' + M + ' mM gives ' + osm + ' mOsm/L. That is ' + (osm < cell ? 'less than' : osm > cell ? 'more than' : 'equal to') + ' 300, so the solution is ' + r + '.', meta: { name: s[0], i: s[1], M: M, ans: r } };
});
T('SA-T3', 'sadv', 85, 'Water potential: which way does water go?', function () {
  for (let g = 0; g < 300; g++) {
    const s1 = ri(4, 12), p1 = ri(0, 6), s2 = rand() < 0.2 ? s1 - p1 : ri(2, 14);
    if (s2 < 2) continue;
    const cell = -s1 + p1, sol = -s2;                         // tenths of MPa
    const f = v => (v < 0 ? '\u2212' : '') + (Math.abs(v) / 10).toFixed(1);
    const ans = cell > sol ? 'Out of the cell' : cell < sol ? 'Into the cell' : 'No net movement';
    const all = ['Into the cell', 'Out of the cell', 'No net movement', 'It cannot be predicted from the solute potential alone'];
    const why = { 'Into the cell': 'Water moves toward the LOWER (more negative) water potential. The cell is ' + f(cell) + ' and the solution is ' + f(sol) + '.', 'Out of the cell': 'Water moves toward the LOWER (more negative) water potential. The cell is ' + f(cell) + ' and the solution is ' + f(sol) + '.',
      'No net movement': 'The two water potentials are different (' + f(cell) + ' and ' + f(sol) + '), so water has a direction.', 'It cannot be predicted from the solute potential alone': 'You also need the pressure. Add the pressure potential to find the total water potential.' };
    if (ans === 'No net movement') { why['Into the cell'] = why['Out of the cell'] = 'The two water potentials are equal, so water has no direction.'; }
    return { prompt: 'A plant cell has a solute potential of \u2212' + (s1 / 10).toFixed(1) + ' MPa and a pressure potential of +' + (p1 / 10).toFixed(1) + ' MPa. It sits in an open solution (pressure potential 0) with a solute potential of \u2212' + (s2 / 10).toFixed(1) + ' MPa. Using \u03a8 = \u03a8s + \u03a8p, which way does water move?', right: ans,
      wrongs: all.filter(x => x !== ans).map(x => [x, why[x]]),
      explain: 'Cell \u03a8 = \u2212' + (s1 / 10).toFixed(1) + ' + ' + (p1 / 10).toFixed(1) + ' = ' + f(cell) + ' MPa. Solution \u03a8 = ' + f(sol) + ' MPa. Water moves toward the lower (more negative) water potential.', meta: { s1: s1, p1: p1, s2: s2, ans: ans } };
  }
  throw new Error('SA-T3');
});
T('SA-T4', 'sadv', 85, 'Solute potential from the formula', function () {
  const R = 0.00831, T0 = 298;
  for (let g = 0; g < 300; g++) {
    const s = pick(SALTS), Cm = pick([0.10, 0.20, 0.25, 0.30, 0.50]), val = -s[1] * Cm * R * T0;
    const fm = v => (v < 0 ? '\u2212' : '+') + fmt(Math.abs(v), 2) + ' MPa';
    const right = fm(val), cand = [fm(-val), fm(-1 * Cm * R * T0), fm(-(s[1] + 1) * Cm * R * T0), fm(-2 * Cm * R * T0)];
    const wr = []; cand.forEach(c => { if (c !== right && wr.indexOf(c) < 0) wr.push(c); });
    if (wr.length < 3) continue;
    const reason = c => c === cand[0] ? 'The sign is wrong. Dissolved solutes make the solute potential negative.' : 'The number of particles is off: ' + s[0] + ' makes i = ' + s[1] + '.';
    return { prompt: 'Use \u03a8s = \u2212iCRT with R = 0.00831 L\u00b7MPa/(mol\u00b7K) and T = 298 K. What is the solute potential of a ' + Cm.toFixed(2) + ' M ' + s[0] + ' solution (i = ' + s[1] + ')?', right: right,
      wrongs: wr.slice(0, 3).map(c => [c, reason(c)]),
      explain: '\u03a8s = \u2212(' + s[1] + ')(' + Cm.toFixed(2) + ')(0.00831)(298) = ' + right + '.', meta: { i: s[1], C: Cm, ans: right } };
  }
  throw new Error('SA-T4');
});

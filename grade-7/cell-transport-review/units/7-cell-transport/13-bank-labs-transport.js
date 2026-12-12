'use strict';
/* ===== Topic: Labs (IDs start with LAB-) ===== */
T('LAB-T1', 'lab', 40, 'Gummi bear lab: what kind of solution?', function () {
  const o = pick(['bigger', 'bigger', 'smaller', 'smaller', 'same']);
  const conc = o === 'bigger' ? pick([0, 1, 2, 4]) : o === 'smaller' ? pick([10, 15, 20]) : null;
  const sol = conc === null ? 'a salt water solution' : conc === 0 ? 'distilled water' : 'a ' + conc + '% salt water solution';
  const ans = o === 'bigger' ? 'Hypotonic' : o === 'smaller' ? 'Hypertonic' : 'Isotonic';
  const move = o === 'bigger' ? 'Water moved into the gummi bear, which happens when the solution has less solute than the bear (hypotonic).' : o === 'smaller' ? 'Water moved out of the gummi bear, which happens when the solution has more solutes than the bear (hypertonic).' : 'Water moved in and out equally, so the bear did not change (isotonic).';
  const why = { Hypotonic: 'Hypotonic would make water rush in, and the bear would get bigger.', Hypertonic: 'Hypertonic would make water rush out, and the bear would get smaller.', Isotonic: 'Isotonic means no change in size, with water moving in and out equally.',
    Insoluble: 'Insoluble means does not dissolve. Tonicity compares the solutes in the solution with the solutes in the cell.' };
  return { prompt: 'In the gummi bear lab, Murphy\u2019s gummi bear was put in ' + sol + ' and ' + (o === 'same' ? 'stayed the same size' : 'got ' + o) + '. The solution was ___ to the gummi bear.',
    right: ans, wrongs: ['Hypotonic', 'Hypertonic', 'Isotonic', 'Insoluble'].filter(x => x !== ans).map(x => [x, why[x]]),
    explain: move, meta: { o: o, ans: ans } };
});
const EGGS = [
  { s: 'A shell-free egg is placed in vinegar', r: 'big', why: 'The solution has fewer solutes than the egg, so water moves into the egg.' },
  { s: 'A shell-free egg is placed in corn syrup', r: 'small', why: 'Corn syrup has far more solutes than the egg, so water moves out of the egg.' },
  { s: 'A shrunken egg that sat in corn syrup is placed in pure water', r: 'big', why: 'Pure water has fewer solutes than the egg, so water moves back in.' },
  { s: 'A shell-free egg is placed in distilled water', r: 'big', why: 'Distilled water has no solutes, so water moves into the egg.' },
  { s: 'A shell-free egg is placed in a very salty solution', r: 'small', why: 'The salty solution has more solutes than the egg, so water moves out of the egg.' },
  { s: 'A shell-free egg is placed in a solution with the same concentration of solutes as the egg', r: 'same', why: 'The concentrations are the same, so water moves in and out equally.' }
];
T('LAB-T2', 'lab', 45, 'Egg lab: what happens to the egg?', function () {
  const e = pick(EGGS);
  const A = { big: 'The egg gets bigger, because water moves in', small: 'The egg gets smaller, because water moves out', same: 'The egg stays the same size, with water moving both ways equally', block: 'The egg stays the same size, because water cannot cross its membrane' };
  const wr = { big: 'Water moves in only when the solution has fewer solutes than the egg.', small: 'Water moves out only when the solution has more solutes than the egg.', same: 'Water moves equally both ways only when the concentrations match.', block: 'Water will always cross the membrane.' };
  return { prompt: e.s + '. What happens to the egg?', right: A[e.r], wrongs: Object.keys(A).filter(k => k !== e.r).map(k => [A[k], wr[k]]),
    explain: e.why, meta: { s: e.s, ans: A[e.r] } };
});
F('LAB-F01', 'lab', 15, 'In the egg lab, what does the vinegar do to the eggshell?', 'It dissolves the shell, leaving the egg\u2019s membrane',
  [['It makes the shell hydrophobic', 'The vinegar breaks the shell down. It does not change how the shell reacts to water.'], ['It turns the shell into a solute inside the egg', 'The shell dissolves away. It does not move into the egg.'], ['Nothing happens to the shell', 'The shell dissolves, and that is why the egg looks bigger and squishy.']],
  'The vinegar dissolves the shell, so only the egg\u2019s membrane is holding the egg together.');
F('LAB-F02', 'lab', 35, 'A shell-free egg sits in vinegar and gets bigger. What explains it?', 'Water moved into the egg by osmosis',
  [['Vinegar particles are bigger than the egg\u2019s membrane and pushed it out', 'It is water that moves, by osmosis. The egg grows because water entered.'], ['The egg\u2019s cell membrane made new egg', 'The egg got bigger because of water, not because it grew new material.'], ['Solutes moved out of the egg', 'Solutes are too big to cross. It was water that moved.']],
  'There is less solute in the vinegar than in the egg, so water rushes in by osmosis.');
F('LAB-F03', 'lab', 35, 'A shell-free egg is placed in corn syrup and gets smaller. Why?', 'Water moved out of the egg toward the corn syrup',
  [['Sugar moved into the egg and made it dense', 'Sugar is too big to cross the membrane.'], ['The egg lost solutes', 'The solutes could not cross. Water moved.'], ['The corn syrup is hypotonic', 'Corn syrup has more solutes than the egg, so it is hypertonic.']],
  'The corn syrup has a lot more solute than the egg. Water goes toward more solutes, so it leaves the egg.');
F('LAB-F04', 'lab', 30, 'Compared with an egg, corn syrup is', 'hypertonic',
  [['hypotonic', 'Hypotonic would make water rush into the egg.'], ['isotonic', 'Isotonic would not change the egg\u2019s size.'], ['insoluble', 'Tonicity words compare solutes. Corn syrup has far more.']],
  'Corn syrup has more solutes than the egg, so it is hypertonic.');
F('LAB-F05', 'lab', 40, 'An egg shrank in corn syrup. What could we put it in to bring it back to normal size?', 'Pure water',
  [['More corn syrup', 'More corn syrup is hypertonic, and it would shrink the egg further.'], ['A very salty solution', 'A very salty solution is hypertonic, so water would keep leaving.'], ['Nothing, because the egg cannot change size again', 'Water crosses the membrane both ways, so the egg can grow again.']],
  'Pure water is hypotonic, so water rushes back into the egg.');
F('LAB-F06', 'lab', 40, 'Mr. Ward rinses the egg that sat in corn syrup and cracks it open. What does he find?', 'The inside is not sweet, because the sugar was too big to cross',
  [['The inside is sweet, because the sugar moved into the egg', 'Sugar is too big to cross the membrane.'], ['The inside is sweet, because the water carried the sugar in', 'Water moved out of the egg, not in.'], ['The inside is salty, because the syrup contains salt', 'Corn syrup has sugar in it, not salt, and neither one crossed.']],
  'Only the water moved. The sugar stayed outside.');
F('LAB-F07', 'lab', 40, 'In the corn syrup trial, which way did the water move and which way did the sugar move?', 'Water moved out of the egg, and the sugar stayed outside',
  [['Water moved in, and the sugar moved out', 'Both of those are backward.'], ['Both water and sugar moved into the egg', 'Sugar is too big. Water moved out.'], ['Neither moved, because the egg stayed the same', 'The egg got smaller because water moved out.']],
  'Water goes toward more solutes, and sugar is too big to cross.');
F('LAB-F08', 'lab', 25, 'A gummi bear gets bigger in salt water. Which way did the water move?', 'Into the gummi bear',
  [['Out of the gummi bear', 'If water left, the bear would shrink.'], ['Equally in and out', 'Equal movement would leave the size the same.'], ['It did not move', 'Water will always cross.']],
  'A bigger gummi bear means water moved in, so the salt water was hypotonic to the bear.');
F('LAB-F09', 'lab', 35, 'Murphy puts a gummi bear in very concentrated salt water. It shrinks. Why?', 'The salt water has more solutes, so water moved out of the bear',
  [['The salt water has fewer solutes, so water moved out', 'Water moves toward more solutes, so the water would have moved in.'], ['The gummi bear dissolved completely', 'The bear lost water, but it did not dissolve.'], ['Salt moved into the bear and made it smaller', 'Salt cannot cross the bear\u2019s membrane, and entering would not shrink it.']],
  'More solutes in the solution means hypertonic, so water goes out.');
F('LAB-F10', 'lab', 40, 'In the red onion lab, the cells were put in salt water. What did you see?', 'The cell pulled away from the cell wall',
  [['The cell burst open and spilled out', 'In a hypertonic solution water leaves, so the cell shrinks.'], ['The cell wall dissolved into the water', 'The cell wall stays. The cell inside shrinks away from it.'], ['The cell got much bigger and rounder', 'Salt water is hypertonic, so water left the cell.']],
  'Water rushed out, and the cell pulled away from the cell wall. That is plasmolysis.');
F('LAB-F11', 'lab', 45, 'In the red onion lab, which kind of solution caused plasmolysis?', 'A hypertonic solution',
  [['A hypotonic solution', 'A hypotonic solution would make water rush in.'], ['An isotonic solution', 'An isotonic solution would not change the cell.'], ['A solution with no solutes', 'A solution with no solutes is hypotonic, so water would rush in.']],
  'Plasmolysis happens when water rushes out in a hypertonic solution.');
F('LAB-F12', 'lab', 20, 'Plasmolysis is when', 'the cell pulls away from the cell wall',
  [['the cell wall pulls away from the cell', 'It is the cell that pulls away from the wall.'], ['the cell bursts open', 'Plasmolysis is shrinking, not bursting.'], ['the cell takes in water until it is full', 'That would be a hypotonic solution. Plasmolysis is water leaving.']],
  'Plasmolysis is the cell pulling away from the cell wall as water leaves.');
F('LAB-F13', 'lab', 45, 'After plasmolysis, a student rinses the onion with pure water. What would you expect?', 'Water moves back in and the cell fills out again',
  [['The cell stays pulled away from the wall forever', 'Pure water is hypotonic, so water rushes back in.'], ['Even more water leaves the cell and the cell shrinks', 'Pure water has fewer solutes than the cell, so water goes in.'], ['The cell wall dissolves into the pure water', 'The cell wall is not changed by water.']],
  'Pure water is hypotonic, so water rushes back into the cell.');
/* ===== Topic: Active and passive transport (IDs start with TRN-) ===== */
const LANE_Q = [
  { q: 'Which lane shows active transport?', t: 'act' },
  { q: 'Which lane shows facilitated diffusion?', t: 'fac' },
  { q: 'In which lane do the particles cross the bilayer on their own, with the gradient and no energy?', t: 'diff' },
  { q: 'In which lane can the particles NOT get across the membrane at all?', t: 'blk' },
  { q: 'Which lane uses ATP from the cell?', t: 'act' },
  { q: 'In which lane do particles move against the concentration gradient?', t: 'act' },
  { q: 'Which lane has a protein helping the particles across, but no energy spent?', t: 'fac' }
];
T('TRN-T1', 'trn', 45, 'Which lane shows which kind of transport? (diagram)', function () {
  const types = shuffle(['diff', 'fac', 'act', 'blk']), item = pick(LANE_Q), L = ['A', 'B', 'C', 'D'];
  const idx = types.indexOf(item.t);
  return { prompt: fig(lanesSVG(types)) + item.q + ' (ATP is the cell\u2019s energy.)', right: 'Lane ' + L[idx],
    wrongs: [0, 1, 2, 3].filter(i => i !== idx).map(i => ['Lane ' + L[i], 'Lane ' + L[i] + ' shows ' + MECH[types[i]] + '. That is not what the question asks.']),
    explain: 'Lane ' + L[idx] + ' shows ' + MECH[item.t] + '.', meta: { types: types, ans: 'Lane ' + L[idx], t: item.t } };
});
const PASSIVE = ['Diffusion', 'Osmosis', 'Facilitated diffusion'], ACTIVE = ['A protein pump', 'Endocytosis'];
const PA_WHY = { Diffusion: 'Diffusion spends no energy and goes with the gradient, so it is passive.', Osmosis: 'Osmosis is diffusion of water. It spends no energy, so it is passive.', 'Facilitated diffusion': 'Facilitated diffusion uses carrier proteins but no energy, so it is passive.',
  'A protein pump': 'A protein pump spends energy to go against the gradient, so it is active.', Endocytosis: 'In endocytosis the cell spends energy to surround and consume something, so it is active.' };
T('TRN-T2', 'trn', 35, 'Active or passive?', function () {
  if (rand() < 0.5) {
    const a = pick(ACTIVE);
    return { prompt: 'Which of these is a type of active transport?', right: a, wrongs: PASSIVE.map(p => [p, PA_WHY[p] + ' It is not active.']), explain: PA_WHY[a], meta: { ans: a } };
  }
  const p = pick(PASSIVE);
  return { prompt: 'Which of these does NOT make the cell spend energy?', right: p,
    wrongs: ACTIVE.map(a => [a, PA_WHY[a] + ' It does make the cell spend energy.']).concat([['Moving particles from a low concentration to a high concentration', 'Going from low to high is against the gradient, and that takes energy.']]),
    explain: PA_WHY[p], meta: { ans: p } };
});
T('TRN-T3', 'trn', 50, 'Which kind of transport goes with this gradient?', function () {
  let x, y; do { x = ri(2, 30); y = ri(2, 30); } while (Math.abs(x - y) < 6);
  const where = pick([['outside the cell', 'inside the cell', 'into'], ['inside the cell', 'outside the cell', 'out of']]);
  const against = pick([true, false]);
  /* make the numbers match the story: moving down the gradient needs more particles at the start */
  const hi = Math.max(x, y), lo = Math.min(x, y), from = against ? lo : hi, to = against ? hi : lo;
  const P = 'Passive transport: it goes with the gradient and needs no energy', A = 'Active transport: it goes against the gradient and needs energy (ATP)';
  const ans = against ? A : P;
  return { prompt: 'There are ' + from + ' particles per area ' + where[0] + ' and ' + to + ' particles per area ' + where[1] + '. Particles move from ' + where[0] + ' to ' + where[1] + '. What kind of transport must this be?', right: ans,
    wrongs: [[against ? P : A, against ? 'Going from low to high is against the gradient, so it needs energy.' : 'Going from high to low is with the gradient, so no energy is needed.'],
             ['Passive transport, but only if the cell spends ATP', 'Passive transport never spends energy.'],
             ['Active transport, because it goes with the gradient', 'Active transport goes against the gradient. This movement goes ' + (against ? 'against' : 'with') + ' it.']],
    explain: 'The particles go from ' + from + ' to ' + to + ', which is ' + (against ? 'low to high, against the gradient. That takes energy.' : 'high to low, with the gradient. That takes no energy.'), meta: { from: from, to: to, ans: ans } };
});
F('TRN-F01', 'trn', 20, 'Passive transport is', 'transport where the cell spends no energy and the particles go with the gradient',
  [['transport where the cell spends energy to go against the gradient', 'That is active transport.'], ['transport that only moves water', 'Osmosis is one passive transport, but diffusion and facilitated diffusion are passive too.'], ['transport that needs a protein pump', 'A protein pump is active transport.']],
  'Passive transport: no energy spent by the cell, with the gradient. Osmosis, diffusion, and facilitated diffusion.');
F('TRN-F02', 'trn', 20, 'Active transport is', 'transport where the cell spends energy and goes against the gradient',
  [['transport where no energy is spent by the cell at all', 'That is passive transport.'], ['transport that only goes from high to low concentration', 'That is with the gradient. Active transport can go against it.'], ['transport that only happens in plant cells and algae', 'Active transport happens in all cells.']],
  'Active transport: energy spent by the cell, against the gradient. The protein pump and endocytosis.');
F('TRN-F03', 'trn', 25, 'Which of these requires the cell to spend energy?', 'Endocytosis',
  [['Osmosis', 'Osmosis is passive.'], ['Diffusion', 'Diffusion is passive.'], ['Facilitated diffusion', 'Facilitated diffusion uses proteins but no energy.']],
  'Endocytosis, where the cell surrounds and consumes something, uses energy, so it is active.');
F('TRN-F04', 'trn', 25, 'Facilitated diffusion is', 'diffusion with the help of carrier proteins',
  [['diffusion that needs ATP', 'Facilitated diffusion is passive, so it needs no ATP.'], ['pumping particles from low to high concentration', 'That is a protein pump, which is active transport.'], ['water moving across the membrane', 'That is osmosis.']],
  'Carrier proteins act like hallways that let things through, going with the gradient.');
F('TRN-F05', 'trn', 25, 'Carrier proteins are best compared to', 'hallways that let things through the membrane',
  [['a thick wall that keeps absolutely everything out', 'Carrier proteins let things through.'], ['a boat pump that runs on a motor and burns fuel', 'That fits the protein pump, not carrier proteins.'], ['a bouncer who throws particles back out to the street', 'Carrier proteins help things through. They do not throw them out.']],
  'In facilitated diffusion, carrier proteins are hallways that let particles through.');
F('TRN-F06', 'trn', 35, 'Does facilitated diffusion use energy from the cell?', 'No, because the particles go with the gradient',
  [['Yes, because proteins always need ATP', 'These proteins only give a path, so no energy is needed.'], ['Yes, because the particles are too big', 'Being too big for the bilayer is why they need a protein, but they still go with the gradient for free.'], ['It depends on the temperature', 'Temperature does not change whether energy is spent.']],
  'Facilitated diffusion is a kind of passive transport. The cell spends no energy.');
F('TRN-F07', 'trn', 25, 'A protein pump moves particles', 'from a low concentration to a high concentration',
  [['from a high concentration to a low concentration', 'That is the direction of diffusion.'], ['only when the concentrations are equal', 'The pump is for moving against the gradient.'], ['without using any energy', 'The protein pump uses energy.']],
  'The protein pump forces particles from low concentration to high concentration, and it uses energy.');
F('TRN-F08', 'trn', 35, 'Why is a protein pump like a boat pump?', 'It uses energy to force things where they would not go',
  [['Both let things flow freely without using any energy', 'Both need energy.'], ['Both can only move things from high to low', 'Pumping against the gradient is the point.'], ['Both only work when they are underwater', 'The comparison is about forcing things with energy.']],
  'A boat pump pushes water out against the flow. The protein pump pushes particles from low to high.');
F('TRN-F09', 'trn', 20, 'In endocytosis, the cell', 'surrounds and consumes something',
  [['lets it float through the bilayer', 'That is simple diffusion.'], ['shrinks away from the cell wall', 'That is plasmolysis.'], ['moves water from high to low', 'That is osmosis.']],
  'Endocytosis is when the cell surrounds and consumes something. It is active transport.');
F('TRN-F10', 'trn', 30, 'An amoeba wraps its membrane around a food particle and takes it in. This is', 'endocytosis, which is active transport',
  [['osmosis, which is passive transport', 'Osmosis is only about water.'], ['facilitated diffusion, which is passive transport', 'Facilitated diffusion uses carrier proteins, not wrapping.'], ['diffusion, which is passive transport', 'The amoeba spends energy to wrap and consume the food.']],
  'Surrounding and consuming is endocytosis, and the cell spends energy to do it.');
F('TRN-F11', 'trn', 25, 'Which type of transport can move particles against the gradient?', 'Active transport',
  [['Passive transport', 'Passive transport goes with the gradient.'], ['Osmosis', 'Osmosis goes from high to low concentration of water.'], ['Diffusion', 'Diffusion goes from high to low.']],
  'Only active transport, which spends energy, can go against the gradient.');
F('TRN-F12', 'trn', 20, 'Osmosis is a type of', 'passive transport',
  [['active transport', 'Osmosis spends no energy.'], ['endocytosis', 'Endocytosis is the cell surrounding and consuming.'], ['protein pump', 'The pump is active transport. Osmosis is passive.']],
  'Osmosis is the diffusion of water, so it is passive.');
F('TRN-F13', 'trn', 45, 'A particle is too big to cross the bilayer. A carrier protein lets it move from high to low concentration with no energy. This is', 'facilitated diffusion',
  [['active transport', 'No energy was spent, and it went with the gradient.'], ['osmosis', 'Osmosis is the diffusion of water.'], ['endocytosis', 'Endocytosis is the cell surrounding and consuming.']],
  'A carrier protein plus no energy plus with the gradient equals facilitated diffusion.');
F('TRN-F14', 'trn', 50, 'Blood in the lungs takes in only part of the oxygen you breathe. Why does that make sense?', 'Oxygen diffuses until the concentrations are about equal',
  [['The cell spends energy to keep some oxygen out', 'Oxygen crosses by diffusion, which is passive. No energy is spent.'], ['Oxygen is too big to cross the membrane', 'Oxygen is small enough to cross.'], ['Diffusion only works when no particles are moving', 'Diffusion happens because particles move.']],
  'Diffusion goes from high to low and stops making a difference at equilibrium, so not all of the oxygen moves.');
F('TRN-F15', 'trn', 25, 'In our diagrams, ATP stands for', 'energy that the cell spends',
  [['a type of carrier protein', 'ATP is the energy, not a protein.'], ['the water that crosses', 'ATP is energy.'], ['the concentration gradient', 'The gradient is a difference in concentration. ATP is energy.']],
  'ATP = energy. Active transport uses it.');
F('TRN-F16', 'trn', 25, 'A cell wants to pump ions from a low concentration to a high concentration. What does it need?', 'Energy (ATP)',
  [['Nothing, because particles always go from low to high', 'Particles naturally go from high to low, so low to high needs energy.'], ['Only a carrier protein', 'A carrier protein is not enough to go against the gradient.'], ['A hypotonic solution', 'Tonicity is about solutes outside and inside the cell. It does not power a pump.']],
  'Going against the gradient takes energy, so active transport needs ATP.');
F('TRN-F17', 'trn', 40, 'A cell runs out of energy. Which would stop working?', 'A protein pump',
  [['Osmosis', 'Osmosis is passive, so it keeps going.'], ['Diffusion of oxygen', 'Diffusion is passive and needs no energy.'], ['Facilitated diffusion', 'Facilitated diffusion is passive and needs no energy.']],
  'Only active transport needs the cell\u2019s energy. Passive transport keeps going.');
F('TRN-F18', 'trn', 45, 'A protein pump keeps moving ions from low to high concentration. What will happen to the concentrations?', 'They will not become equal, because the pump goes against the gradient',
  [['They will become equal, because all transport ends at equilibrium', 'A pump keeps pushing particles to where they are already crowded.'], ['They will become equal in only a few seconds', 'The pump works against equilibrium.'], ['Nothing, because pumps never move particles', 'The pump does move particles, from low to high.']],
  'Diffusion heads toward equilibrium. A pump uses energy to build up a difference instead.');
F('TRN-F19', 'trn', 30, 'Which list has only passive transport?', 'Osmosis, diffusion, and facilitated diffusion',
  [['Osmosis, diffusion, and endocytosis', 'Endocytosis is active.'], ['Protein pump, osmosis, and diffusion', 'The protein pump is active.'], ['Endocytosis and protein pump', 'Both of those are active.']],
  'Passive: osmosis, diffusion, and facilitated diffusion. Active: protein pump and endocytosis.');

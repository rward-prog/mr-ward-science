'use strict';
/* ===== Topic: Osmosis (IDs start with OSM-) ===== */
const rel = (out, inn) => out > inn ? 'hypertonic' : out < inn ? 'hypotonic' : 'isotonic';   // solution compared with the cell
const REL_DEF = { hypertonic: 'more solutes in the solution than inside the cell', hypotonic: 'less solute in the solution than inside the cell', isotonic: 'the same concentration of solutes as inside the cell' };
const TEST_PAIRS = ['20/15', '15/80', '5/0'];          // the cell pictures on the real test: never reuse these exact numbers
const okPair = (inn, out) => TEST_PAIRS.indexOf(inn + '/' + out) < 0;

T('OSM-T1', 'osm', 35, 'Which way will the water go? (membrane diagram)', function () {
  const eq = rand() < 0.25; let nA, nB;
  if (eq) { nA = nB = ri(4, 16); } else { do { nA = ri(3, 18); nB = ri(3, 18); } while (Math.abs(nA - nB) < 3); }
  const ans = eq ? 'Equally in both directions' : (nA > nB ? 'Toward side A' : 'Toward side B');
  const all = ['Toward side A', 'Toward side B', 'Equally in both directions', 'Water would not cross the membrane'];
  const why = {
    'Toward side A': eq ? 'Both sides have the same number of solutes, so the water has no reason to favor either side.' : 'Water goes toward the side with more solutes, and side A has fewer.',
    'Toward side B': eq ? 'Both sides have the same number of solutes, so the water has no reason to favor either side.' : 'Water goes toward the side with more solutes, and side B has fewer.',
    'Equally in both directions': 'The two sides have different amounts of solute, so there is an overall movement of water.',
    'Water would not cross the membrane': 'Water will always cross the membrane. The solutes are the ones that cannot cross.'
  };
  return {
    prompt: fig(sidesSVG(nA, nB, 'A', 'B', true, 'The purple dots are solutes. They are too big to cross the membrane.')) + 'The solutes cannot cross the membrane, but water can. Which way will the water go overall?',
    right: ans, wrongs: all.filter(x => x !== ans).map(x => [x, why[x]]),
    explain: eq ? 'Both sides have ' + nA + ' solutes. Water crosses both ways equally.' : 'Side ' + (nA > nB ? 'A' : 'B') + ' has more solutes, so it has the lower concentration of water. Water goes from a higher concentration of water to a lower concentration of water.',
    meta: { nA: nA, nB: nB, ans: ans }
  };
});
T('OSM-T2', 'osm', 50, 'Which side has the higher concentration of water?', function () {
  let nA, nB; do { nA = ri(3, 18); nB = ri(3, 18); } while (Math.abs(nA - nB) < 3);
  const ans = nA < nB ? 'Side A' : 'Side B';
  return {
    prompt: fig(sidesSVG(nA, nB, 'A', 'B', true, 'The purple dots are solutes dissolved in the water.')) + 'Which side has the higher concentration of WATER?',
    right: ans,
    wrongs: [[nA < nB ? 'Side B' : 'Side A', 'That side has more solutes, so it has less water in each area. Its concentration of water is lower.'],
             ['They are the same', 'The sides have different amounts of solute, so the water concentrations are different.'],
             ['Neither, because only solutes have a concentration', 'Water has a concentration too. More solutes means a lower concentration of water.']],
    explain: 'Side ' + (nA < nB ? 'A' : 'B') + ' has fewer solutes, so more of each area is water. Water moves from the higher concentration of water to the lower one.',
    meta: { nA: nA, nB: nB, ans: ans }
  };
});
T('OSM-T3', 'osm', 40, 'Water direction from percent solutes', function () {
  for (let g = 0; g < 300; g++) {
    const inn = pick([5, 10, 15, 20, 25, 30, 35, 40]), out = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 50, 60, 80]);
    if (!okPair(inn, out) || (inn === out && rand() < 0.5)) continue;
    const who = pick(['a red blood cell', 'a cell', 'an onion cell', 'a gummi bear cell']), r = rel(out, inn);
    const ans = r === 'hypertonic' ? 'Out of the cell' : r === 'hypotonic' ? 'Into the cell' : 'Equally into and out of the cell';
    const all = ['Into the cell', 'Out of the cell', 'Equally into and out of the cell', 'Water would not cross the membrane'];
    const why = { 'Into the cell': 'The solution has more solutes than the cell, so water goes toward the solution, not into the cell.', 'Out of the cell': 'The cell has more solutes than the solution, so water goes toward the cell, not out of it.',
      'Equally into and out of the cell': 'The concentrations are different, so more water goes one way.', 'Water would not cross the membrane': 'Water will always cross the membrane.' };
    if (r === 'isotonic') { why['Into the cell'] = 'The solute concentrations are the same, so water has no reason to favor going in.'; why['Out of the cell'] = 'The solute concentrations are the same, so water has no reason to favor going out.'; }
    return {
      prompt: 'Mr. Ward puts ' + who + ' with ' + inn + '% solutes inside into a solution with ' + (out === 0 ? 'no solutes (distilled water)' : out + '% solutes') + '. The solutes cannot cross the membrane. Which way does the water go overall?',
      right: ans, wrongs: all.filter(x => x !== ans).map(x => [x, why[x]]),
      explain: 'The solution is ' + r + ' to the cell (' + REL_DEF[r] + '). ' + (r === 'isotonic' ? 'Water moves both ways equally.' : 'Water goes toward the side with more solutes.'),
      meta: { inn: inn, out: out, ans: ans }
    };
  }
  throw new Error('OSM-T3');
});
F('OSM-F01', 'osm', 15, 'Osmosis is', 'the diffusion of water',
  [['the diffusion of solutes', 'Osmosis is the diffusion of water specifically.'], ['an active transport that uses ATP', 'Osmosis is passive. It spends no energy.'], ['the movement of food into a cell', 'That describes endocytosis. Osmosis is the diffusion of water.']],
  'Osmosis is the diffusion of water across a membrane.');
F('OSM-F02', 'osm', 25, 'In osmosis, water moves from', 'a higher concentration of water to a lower concentration of water',
  [['a lower concentration of water to a higher concentration of water', 'That is backward. Like all diffusion, it goes from high to low.'], ['a higher concentration of solutes to a lower concentration of solutes', 'Solutes are not what moves in osmosis. Water goes toward the solutes.'], ['the inside of the cell to the outside, always', 'The direction depends on the concentrations, not on being inside or outside.']],
  'Osmosis is diffusion of water, so water goes from a higher concentration of water to a lower one.');
F('OSM-F03', 'osm', 40, 'Water moves toward the side of the membrane that has', 'more solutes',
  [['fewer solutes', 'That side already has more water. Water moves toward more solutes.'], ['the same solutes', 'The same amount of solutes means no net movement.'], ['bigger solutes only', 'The size of the solutes does not decide the direction. The amount does.']],
  'More solutes means a lower concentration of water, and water moves toward the lower concentration.');
F('OSM-F04', 'osm', 35, 'Which statement is true?', 'Water will always cross the membrane',
  [['Water cannot cross the membrane unless the cell spends energy', 'Water crosses by osmosis, which is passive. No energy is spent.'], ['Water is blocked because it is polar', 'Water is small enough to get through the membrane.'], ['Water crosses only when the solutes cross too', 'The solutes can stay behind while water crosses.']],
  'Water is small enough to cross the membrane, and it does so by osmosis with no energy spent.');
F('OSM-F05', 'osm', 40, 'Sugar is too big to cross a membrane. One side has a sugar solution and the other side has pure water. What crosses?', 'Water goes toward the sugar side',
  [['Sugar goes toward the pure water side', 'Sugar is too big to cross, so it stays put.'], ['Nothing crosses, because sugar cannot', 'Water can cross, and it does.'], ['Water goes toward the pure water side', 'Water moves toward the side with more solutes, which is the sugar side.']],
  'Only the water can cross, and it moves toward the side with more solutes.');
F('OSM-F06', 'osm', 25, 'Which has the higher concentration of water?', 'Pure water',
  [['Salt water', 'Salt water has solutes taking up space, so it has less water in each area.'], ['They are the same', 'Pure water has no solutes, so it has the most water.'], ['It depends on the color', 'Color does not matter. Solutes lower the concentration of water.']],
  'Pure water has no solutes, so it has the highest concentration of water.');
F('OSM-F07', 'osm', 35, 'Which statement about osmosis and plant cells is true?', 'Osmosis can happen in plant cells',
  [['Osmosis cannot happen in plant cells, because they have no membrane', 'Plant cells have a cell membrane, and water crosses it by osmosis.'], ['Osmosis only happens in animal cells', 'Osmosis happens in any cell with a membrane, including plant cells.'], ['Osmosis in plant cells needs ATP', 'Osmosis is passive in plant cells too.']],
  'Plant cells have a cell membrane, so osmosis can happen in them too.');
F('OSM-F08', 'osm', 40, 'A membrane has equal solute concentrations on both sides. What happens to the water?', 'It moves in and out equally, with no overall change',
  [['It stops moving, because the cell is balanced', 'The particles never stop moving. They move equally both ways.'], ['It all moves to the side with fewer solutes', 'With equal solutes there is no reason to favor a side.'], ['It cannot cross, because the solutes are equal', 'Water will always cross the membrane.']],
  'At equilibrium, water moves across both ways equally, so there is no overall change.');
F('OSM-F09', 'osm', 40, 'A side with more solutes has a ___ concentration of water.', 'lower',
  [['higher', 'More solutes take up room, so there is less water in each area.'], ['zero', 'There is still water. Its concentration is just lower.'], ['the same', 'More solutes means a lower concentration of water.']],
  'More solutes means a lower concentration of water, and water moves toward the lower concentration.');
F('OSM-F10', 'osm', 25, 'Which of these is an example of osmosis?', 'A raisin in water getting bigger as water moves in',
  [['Perfume spreading through a whole room', 'That is diffusion of perfume particles, not water.'], ['A protein pump moving ions into a cell', 'That is active transport.'], ['A cell surrounding and consuming food', 'That is endocytosis.']],
  'The raisin swells because water diffuses into it. That is osmosis.');
F('OSM-F11', 'osm', 45, 'What is the difference between osmosis and diffusion?', 'Osmosis is the diffusion of water specifically',
  [['Diffusion uses energy and osmosis does not', 'Both are passive and use no energy.'], ['Osmosis moves from low to high and diffusion moves from high to low', 'Both go from high concentration to low concentration.'], ['Osmosis only happens in plant cells', 'Osmosis happens in plant and animal cells.']],
  'Osmosis is a kind of diffusion: the diffusion of water.');
F('OSM-F12', 'osm', 35, 'Murphy’s water bowl has a drop of dye in it. Which statement correctly uses the word osmosis?', 'The water moving is osmosis, but the dye spreading is diffusion',
  [['Osmosis is the dye particles spreading out in the water', 'The dye moving is diffusion. Osmosis is the diffusion of water.'], ['Osmosis is only possible in a bowl with no water in it', 'Osmosis needs water to move.'], ['Osmosis uses ATP from the bowl to move the dye', 'Osmosis uses no energy, and it is about water.']],
  'Dye spreading is diffusion. Osmosis is specifically about the water.');
/* ===== Topic: Tonicity (IDs start with TON-) ===== */
function tonicityWrongs(inn, out, ans) {
  return ['hypertonic', 'hypotonic', 'isotonic'].filter(x => x !== ans).map(x =>
    [C(x), C(x) + ' means ' + REL_DEF[x] + '. Here the solution has ' + out + '% and the cell has ' + inn + '%, so that is not it.']);
}
function pickPair() {
  for (let g = 0; g < 300; g++) {
    const inn = pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60]), out = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 50, 60, 70, 80, 90]);
    if (okPair(inn, out) && !(inn === out && rand() < 0.5)) return [inn, out];
  }
  return [30, 10];
}
T('TON-T1', 'ton', 40, 'What kind of solution is the cell in? (numbers)', function () {
  const pr = pickPair(), inn = pr[0], out = pr[1], r = rel(out, inn);
  const sol = out === 0 ? 'distilled water (pure water, 0% solutes)' : 'a solution with ' + out + '% solutes';
  const wr = tonicityWrongs(inn, out, r); wr.push(['Cannot tell without knowing the temperature', 'You can tell by comparing the concentration of solutes outside and inside the cell.']);
  return { prompt: 'A cell has ' + inn + '% solutes inside. It is placed in ' + sol + '. This solution is ___ to the cell.', right: C(r), wrongs: wr,
    explain: 'The solution has ' + (out > inn ? 'more' : out < inn ? 'fewer' : 'the same amount of') + ' solutes than the cell (' + out + '% vs ' + inn + '%), so it is ' + r + '.', meta: { inn: inn, out: out } };
});
T('TON-T2', 'ton', 50, 'Which solution would be hypo-, hyper-, or isotonic to this cell?', function () {
  const kind = pick(['hypotonic', 'hypertonic', 'isotonic']), x = pick([15, 20, 25, 30, 35, 40, 45, 50]);
  const lowers = [], highers = []; for (let v = 5; v < x; v += 5) lowers.push(v); for (let v = x + 5; v <= 90; v += 5) highers.push(v);
  const lo = shuffle(lowers), hi = shuffle(highers); let right, others;
  if (kind === 'hypotonic') { right = lo[0]; others = [x, hi[0], hi[1]]; }
  else if (kind === 'hypertonic') { right = hi[0]; others = [x, lo[0], lo[1]]; }
  else { right = x; others = [lo[0], hi[0], hi[1]]; }
  const label = v => v + '% solutes';
  return { prompt: 'A cell has ' + x + '% solutes inside. Which solution is ' + kind + ' to the cell?', right: label(right),
    wrongs: others.map(v => [label(v), v + '% is ' + rel(v, x) + ' to a cell with ' + x + '% (' + REL_DEF[rel(v, x)] + '), not ' + kind + '.']),
    explain: kind === 'isotonic' ? 'Isotonic means the same concentration of solutes: ' + x + '%.' : 'Hypo means less and hyper means more. A ' + kind + ' solution has ' + (kind === 'hypotonic' ? 'less' : 'more') + ' solute than the cell\u2019s ' + x + '%.',
    meta: { kind: kind, x: x, right: right } };
});
T('TON-T3', 'ton', 45, 'What happens to the cell?', function () {
  const pr = pickPair(), inn = pr[0], out = pr[1], r = rel(out, inn);
  const A = { swell: 'The cell swells, because water rushes in', shrink: 'The cell shrinks, because water rushes out', same: 'The cell stays the same size, with water moving in and out equally', block: 'The cell stays the same size, because water cannot cross the membrane' };
  const ans = r === 'hypotonic' ? A.swell : r === 'hypertonic' ? A.shrink : A.same;
  const why = { [A.swell]: 'Water rushes in only when the solution has less solute than the cell (hypotonic).', [A.shrink]: 'Water rushes out only when the solution has more solutes than the cell (hypertonic).',
    [A.same]: 'Water moves equally both ways only when the concentrations are the same (isotonic).', [A.block]: 'Water will always cross the membrane.' };
  return { prompt: 'A cell with ' + inn + '% solutes is in ' + (out === 0 ? 'distilled water' : 'a ' + out + '% solution') + '. The solutes cannot cross the membrane. What happens to the cell?', right: ans,
    wrongs: Object.keys(A).map(k => A[k]).filter(x => x !== ans).map(x => [x, why[x]]),
    explain: 'The solution is ' + r + ' to the cell. ' + (r === 'hypotonic' ? 'Water rushes in.' : r === 'hypertonic' ? 'Water rushes out.' : 'Water moves in and out equally.'), meta: { inn: inn, out: out, ans: ans } };
});
T('TON-T4', 'ton', 40, 'What kind of solution is this cell in? (cell picture)', function () {
  const pr = pickPair(), inn = pr[0], out = pr[1], r = rel(out, inn);
  const wr = tonicityWrongs(inn, out, r); wr.push(['Cannot tell from the picture', 'The percentages written on the picture tell you everything you need.']);
  return { prompt: fig(cellSolSVG(inn, out)) + 'What kind of solution is this cell in? (Distilled water is pure water, 0% solutes.)', right: C(r), wrongs: wr,
    explain: 'Compare the solution to the inside of the cell. ' + out + '% vs ' + inn + '%: the solution has ' + (out > inn ? 'more' : out < inn ? 'fewer' : 'the same') + ' solutes, so it is ' + r + '.', meta: { inn: inn, out: out } };
});
F('TON-F01', 'ton', 15, 'Isotonic means', 'the same concentration of solutes outside as inside',
  [['more solutes outside the cell than inside it', 'That is hypertonic.'], ['fewer solutes outside the cell than inside it', 'That is hypotonic.'], ['no solutes at all, anywhere in the solution', 'Isotonic means equal concentrations, not zero.']],
  'Iso means same. An isotonic solution has the same concentration of solutes as the cell.');
F('TON-F02', 'ton', 20, 'Hypotonic means', 'less solute outside the cell',
  [['more solutes outside the cell', 'That is hypertonic.'], ['the same concentration of solutes outside the cell', 'That is isotonic.'], ['the cell has no membrane', 'Hypotonic is about the solutes in the solution compared to the cell.']],
  'Hypo means less. A hypotonic solution has less solute than the cell, like pure water.');
F('TON-F03', 'ton', 20, 'Hypertonic means', 'more solutes in the solution',
  [['less solute in the solution', 'That is hypotonic.'], ['the same amount of solute', 'That is isotonic.'], ['the solution has no water', 'A hypertonic solution still has water. It just has more solutes.']],
  'Hyper means more. A hypertonic solution has more solutes than the cell.');
F('TON-F04', 'ton', 25, 'A cell is in a hypotonic solution. What does the water do?', 'It rushes into the cell',
  [['It rushes out of the cell', 'That happens in a hypertonic solution.'], ['It stops moving', 'Water never stops moving.'], ['It stays out of the cell', 'Water will always cross the membrane.']],
  'Hypotonic means less solute outside, so the water rushes in.');
F('TON-F05', 'ton', 25, 'A cell is in a hypertonic solution. What does the water do?', 'It rushes out of the cell',
  [['It rushes into the cell', 'That happens in a hypotonic solution.'], ['It stays exactly where it is', 'Water moves toward the higher concentration of solutes.'], ['It turns into solutes', 'Water stays water. It moves across the membrane.']],
  'Hypertonic means more solutes outside, so the water rushes out.');
F('TON-F06', 'ton', 30, 'A red blood cell sits in an isotonic solution all afternoon. What are the water molecules doing at its membrane?', 'Crossing in and out at the same rate',
  [['Nothing, because they have all stopped moving', 'Particles are always moving. Only the net movement is zero.'], ['Crossing only into the cell until it is full', 'In an isotonic solution the movement is equal both ways.'], ['Crossing only out of the cell until it is empty', 'Water still crosses both ways, at the same rate.']],
  'At equilibrium, water moves in and out equally, so there is no overall change.');
F('TON-F07', 'ton', 30, 'Why do hospitals use IV fluid instead of plain water?', 'IV fluid is isotonic, so it will not dehydrate or explode the cells',
  [['Plain water is hypertonic and would dry out the cells', 'Plain water is hypotonic, and it would make cells swell.'], ['IV fluid is hypotonic so the cells can take in more water', 'IV fluid is isotonic, which keeps the cells the same size.'], ['Plain water is not a solution, so it would not cross the membrane', 'Water crosses the membrane. The problem is that pure water is hypotonic.']],
  'IV fluid has the same concentration as the cells, so water does not rush in or out.');
F('TON-F08', 'ton', 40, 'After a long bath, your fingers get pruny. According to our notes, the bath water is ___ compared to your skin cells.', 'hypotonic',
  [['hypertonic', 'Hypertonic would pull water out of the cells.'], ['isotonic', 'Isotonic would not change the cells.'], ['neither, because water cannot cross a membrane', 'Water will always cross the membrane.']],
  'Plain water has less solute than the cells, so it is hypotonic, and water goes into the cells.');
F('TON-F09', 'ton', 35, 'Compared with the cells in your body, ocean water is', 'Hypertonic',
  [['Hypotonic', 'Salt water has more solutes than your cells, not fewer.'], ['Isotonic', 'Isotonic means equal. Ocean water has far more solutes than your body.'], ['None of these', 'Salt water is hypertonic to your cells.']],
  'Salt water has more solutes than your cells, so it is hypertonic. Water would rush out of your cells.');
F('TON-F10', 'ton', 40, 'Mr. Ward moves a saltwater fish into a pool of fresh water. Which way does the water go?', 'Into the fish\u2019s cells',
  [['Out of the fish\u2019s cells', 'The fish\u2019s cells have more solutes, so water goes toward them.'], ['Equally in both directions with no net movement', 'The two have different concentrations, so there is a net movement.'], ['It does not move, because water cannot cross', 'Water will always cross the membrane.']],
  'Fresh water has fewer solutes than the fish\u2019s cells. It is hypotonic, so water rushes in.');
F('TON-F11', 'ton', 40, 'A raisin is dropped into a cup of pure water. The raisin gets plump. The water is', 'hypotonic to the raisin',
  [['hypertonic to the raisin', 'Hypertonic would pull water out of the raisin and shrink it.'], ['isotonic to the raisin', 'Isotonic would not change the size of the raisin.'], ['a solute in the raisin', 'The water is the solvent, not a solute.']],
  'Pure water has less solute than the raisin, so water moves in. That is hypotonic.');
F('TON-F12', 'ton', 25, 'Which prefix means \u201cless\u201d?', 'Hypo',
  [['Hyper', 'Hyper means more.'], ['Iso', 'Iso means same.'], ['Phil', 'Phil means loving, as in hydrophilic.']],
  'Hypo means less (as in hypotonic), hyper means more, and iso means same.');
F('TON-F13', 'ton', 40, 'Mr. Ward salts cucumber slices and they get limp as water leaks out. The salt makes a ___ environment.', 'hypertonic',
  [['hypotonic', 'Hypotonic would make water go into the cucumber cells.'], ['isotonic', 'Isotonic would not make water leave.'], ['insoluble', 'Salt dissolves, so it is soluble. Insoluble is not a tonicity.']],
  'Water leaves toward the salt, so the salty surroundings are hypertonic.');
F('TON-F14', 'ton', 50, 'After a flood, seawater soaks a farm field and the crops die. Compared with the plant\u2019s root cells, the salty soil water is', 'hypertonic, so water leaves the roots',
  [['hypotonic, so water rushes into the roots', 'Salty water has more solutes than the root cells, so it is hypertonic.'], ['isotonic, so the roots keep their water', 'Seawater has far more solutes than the root cells.'], ['hypertonic, so water rushes into the roots', 'In a hypertonic solution water rushes out of the cells, not in.']],
  'Seawater is hypertonic, so water rushes out of the roots by osmosis, and the plants dry out.');
F('TON-F15', 'ton', 55, 'A 10% solution is hypertonic to one cell and hypotonic to another cell. How is that possible?', 'Tonicity compares the solution to a cell, and the two cells have different concentrations',
  [['The solution changes concentration when different cells are put in it', 'The solution stays at 10%. It is the cells that differ.'], ['One of the cells has no membrane', 'Both cells have membranes. They just have different solute concentrations.'], ['Tonicity depends on the color of the cell', 'Tonicity is about concentration of solutes.']],
  'Hypo-, hyper-, and isotonic always compare a solution with a particular cell. A cell with 5% inside sees 10% as hypertonic, and a cell with 20% sees it as hypotonic.');
F('TON-F16', 'ton', 45, 'A nurse accidentally gives a patient an IV of pure water. What happens to the patient\u2019s blood cells?', 'Water rushes in and the cells swell',
  [['Water rushes out and the cells shrink', 'Pure water has less solute, so water goes in, not out.'], ['Nothing happens, because water is isotonic', 'Pure water is hypotonic to the cells.'], ['The cells take in solutes by diffusion', 'The solutes are too big to cross. It is the water that moves.']],
  'Pure water is hypotonic to blood cells, so water rushes into them. That is why IV fluid is isotonic.');
F('TON-F17', 'ton', 30, 'A scientist wants a solution that makes a cell shrink. Which kind should she use?', 'A hypertonic solution',
  [['A hypotonic solution', 'A hypotonic solution makes the cell swell.'], ['An isotonic solution', 'An isotonic solution keeps the cell the same size.'], ['Distilled water', 'Distilled water is hypotonic, so cells swell in it.']],
  'In a hypertonic solution the water rushes out and the cell shrinks.');
F('TON-F18', 'ton', 45, 'A cell stays the same size in a solution. What can you conclude?', 'It is probably isotonic, with water moving both ways equally',
  [['No water is crossing the membrane, because the cell is full', 'Water crosses the membrane both ways equally. That is why the size stays the same.'], ['The solution is hypotonic, and water is rushing in', 'In a hypotonic solution the cell would swell.'], ['The solution is hypertonic, and water is rushing out', 'In a hypertonic solution the cell would shrink.']],
  'No change in size means water moves in and out equally, which is what happens in an isotonic solution.');
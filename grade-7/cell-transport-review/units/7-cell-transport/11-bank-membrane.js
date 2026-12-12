'use strict';
/* ===== Topic: Phospholipids and the bilayer (IDs start with BIL-) ===== */
const HEAD_PROPS = ['hydrophilic', 'polar', 'the part that loves water', 'the phosphate group', 'the part that touches the water'];
const TAIL_PROPS = ['hydrophobic', 'nonpolar', 'the part that hates water', 'the lipid', 'the part in the middle of the membrane, away from the water'];
function lipidQuestion(kind) {
  const tags = shuffle(['A', 'B', 'C', 'D', 'E', 'F']).slice(0, 2), headTag = tags[0], tailTag = tags[1];
  const isHead = rand() < 0.5, prop = isHead ? pick(HEAD_PROPS) : pick(TAIL_PROPS);
  const right = isHead ? headTag : tailTag, other = isHead ? tailTag : headTag;
  const headDesc = 'the head (the phosphate group), which is polar and hydrophilic, so it loves water', tailDesc = 'the tail (the lipid), which is nonpolar and hydrophobic, so it hates water';
  return {
    prompt: fig(lipidSVG(kind, headTag, tailTag)) + 'Which labeled part is ' + prop + '?',
    right: 'Part ' + right,
    wrongs: [['Part ' + other, 'Part ' + other + ' is ' + (isHead ? tailDesc : headDesc) + '. That is the opposite of ' + prop + '.'],
             ['Both ' + headTag + ' and ' + tailTag, 'The two parts are opposites: one loves water and one hates water. Only one of them is ' + prop + '.'],
             ['Neither ' + headTag + ' nor ' + tailTag, 'One of the two labeled parts is ' + prop + '.']],
    explain: 'Part ' + right + ' is ' + (isHead ? headDesc : tailDesc) + '.',
    meta: { prop: prop, headTag: headTag, tailTag: tailTag, ans: right, isHead: isHead }
  };
}
T('BIL-T1', 'bil', 40, 'Which labeled part of the bilayer? (diagram)', function () { return lipidQuestion('bilayer'); });
T('BIL-T2', 'bil', 35, 'Which labeled part of one phospholipid? (diagram)', function () { return lipidQuestion('one'); });
F('BIL-F01', 'bil', 15, 'The head of a phospholipid is the', 'phosphate group',
  [['fatty acid tail', 'The tail is the lipid. The head is the phosphate group.'], ['carrier protein', 'A carrier protein is a separate molecule that sits in the membrane.'], ['cell nucleus', 'The nucleus is an organelle, not part of a phospholipid.']],
  'A phospholipid has a head (the phosphate group) and a tail (the lipid).');
F('BIL-F02', 'bil', 15, 'The tail of a phospholipid is the', 'lipid',
  [['phosphate group', 'The phosphate group is the head.'], ['ion', 'An ion is a charged particle. The tail is a lipid.'], ['carrier protein', 'A carrier protein is a separate molecule that sits in the membrane.']],
  'The tail is the lipid. It is nonpolar and hydrophobic.');
F('BIL-F03', 'bil', 25, 'Which pair of words describes the head of a phospholipid?', 'Polar and hydrophilic',
  [['Nonpolar and hydrophobic', 'That describes the tail.'], ['Polar and hydrophobic', 'A polar part loves water, so it is hydrophilic, not hydrophobic.'], ['Nonpolar and hydrophilic', 'A nonpolar part hates water, so it is hydrophobic, not hydrophilic.']],
  'The head is polar, and polar things love water, so it is hydrophilic.');
F('BIL-F04', 'bil', 25, 'Which pair of words describes the tail of a phospholipid?', 'Nonpolar and hydrophobic',
  [['Polar and hydrophilic', 'That describes the head.'], ['Polar and hydrophobic', 'The tail is nonpolar. A polar part would love water.'], ['Nonpolar and hydrophilic', 'A nonpolar part hates water, so it is hydrophobic.']],
  'The tail is nonpolar, so it hates water. That is hydrophobic.');
F('BIL-F05', 'bil', 20, 'Water is polar. Which part of a phospholipid is attracted to water?', 'The head',
  [['The tail', 'The tail is nonpolar and hates water.'], ['Both the head and the tail', 'Only the polar head loves water.'], ['Neither part', 'The polar head is attracted to the polar water.']],
  'Water is polar, and the polar, hydrophilic head loves water.');
F('BIL-F06', 'bil', 35, 'Why do phospholipids line up in two layers, with the tails in the middle?', 'The heads love the water on both sides and the tails hide from it',
  [['The tails love the water and the heads hide from it', 'It is the other way around. The heads love water and the tails hate it.'], ['The heads and tails both hate water', 'The heads are hydrophilic, so they love water.'], ['The membrane needs exactly two layers to be fluid', 'The layers form because of how the heads and tails react to water.']],
  'Heads face the watery sides. Tails are hydrophobic, so they tuck into the middle, away from the water.');
F('BIL-F07', 'bil', 15, 'The phospholipid bilayer is', 'two layers of phospholipids',
  [['one layer of phospholipids', 'Bi means two. There are two layers.'], ['two layers of water', 'The bilayer is made of phospholipids, not water.'], ['a layer of phospholipids and a layer of proteins', 'The bilayer is two layers of phospholipids. Proteins sit in or across it.']],
  'Bilayer means two layers, and both are phospholipids.');
F('BIL-F08', 'bil', 30, 'The cell membrane is described as fluid. What does that mean?', 'The phospholipids can move around',
  [['The membrane is made of water, like a puddle', 'It is made of phospholipids. Fluid describes how they can move.'], ['Nothing can ever cross the membrane at all', 'Fluid describes the movement of the phospholipids, not what crosses.'], ['The membrane is a hard, stiff wall around the cell', 'Fluid means the opposite of stiff.']],
  'Fluid means the phospholipids can slide around, so the membrane is flexible.');
F('BIL-F09', 'bil', 45, 'Murphy\u2019s owner has greasy hands and rinses them with plain water. The water beads up and rolls off. Why?', 'Grease is nonpolar and water is polar, so they do not mix',
  [['Grease is polar, so it repels polar water', 'Polar things mix with polar water. Grease is nonpolar.'], ['Water is nonpolar, so it cannot mix with grease', 'Water is polar, not nonpolar.'], ['The grease dissolves the water', 'Water is the solvent in most mixtures. Grease does not mix with it at all.']],
  'Nonpolar grease is like the nonpolar tails of a phospholipid: it hates water.');
F('BIL-F10', 'bil', 10, 'Hydrophilic means', 'loves water',
  [['hates water', 'That is hydrophobic.'], ['cannot dissolve', 'That is insoluble.'], ['has no charge', 'No charge is nonpolar. Hydrophilic means loves water.']],
  'Hydro means water and philic means loving: hydrophilic means loves water.');
F('BIL-F11', 'bil', 10, 'Hydrophobic means', 'hates water',
  [['loves water', 'That is hydrophilic.'], ['spreads out evenly', 'That describes what diffusion does, not hydrophobic.'], ['has a charge', 'Hydrophobic means hates water, and that goes with a nonpolar tail.']],
  'Hydro means water and phobic means fearing: hydrophobic means hates water.');
F('BIL-F12', 'bil', 20, 'Which structure forms the outer boundary of an animal cell and is made of a phospholipid bilayer?', 'The cell membrane',
  [['The cytoplasm', 'The cytoplasm is the jelly-like fluid inside the cell.'], ['The cell wall', 'Animal cells do not have a cell wall, and a cell wall is not a bilayer.'], ['The nucleus', 'The nucleus is inside the cell, not its outer boundary.']],
  'The cell membrane is the phospholipid bilayer that surrounds the cell.');
F('BIL-F13', 'bil', 35, 'In a phospholipid bilayer, where are the hydrophobic tails?', 'In the middle, facing each other',
  [['On the outside, facing the water', 'The outside faces the water, so that is where the hydrophilic heads are.'], ['Only on the outer layer', 'Both layers have tails, and all of them point inward.'], ['Spread randomly through the whole membrane', 'The tails line up in the middle because they hide from the water.']],
  'The tails point inward and meet in the middle, while the heads face the water on both sides.');

/* ===== Topic: Selective permeability (IDs start with PRM-) ===== */
const CAN = [['Water', 'Water is small enough to cross.'], ['Oxygen', 'Oxygen is small enough to cross.'], ['CO\u2082', 'CO\u2082 is small enough to cross.']];
const CANT = [['Sugar', 'Sugar is too big to cross.'], ['Salt', 'Salt is too big to cross.'], ['K\u207a ions', 'Ions are charged, so no ions get through.'], ['Na\u207a ions', 'Ions are charged, so no ions get through.'], ['Ca\u00b2\u207a ions', 'Ions are charged, so no ions get through.']];
T('PRM-T1', 'prm', 25, 'Which can get through the membrane?', function () {
  const c = pick(CAN), w = shuffle(CANT).slice(0, 3);
  return { prompt: 'Which of these can get through the cell membrane on its own, with no help?', right: c[0],
    wrongs: w.map(x => [x[0], x[1].replace(' to cross', '') + ' So it cannot get through on its own.']),
    explain: c[1] + ' The cell membrane selects on size and polarity.', meta: { ans: c[0] } };
});
T('PRM-T2', 'prm', 30, 'Which can NOT get through the membrane?', function () {
  const n = pick(CANT);
  return { prompt: 'Which of these can NOT get through the cell membrane on its own?', right: n[0],
    wrongs: CAN.map(x => [x[0], x[1] + ' It does get through.']),
    explain: n[1] + ' The cell membrane selects on size and polarity.', meta: { ans: n[0] } };
});
F('PRM-F01', 'prm', 15, 'Selectively permeable means the membrane', 'only lets some things through',
  [['lets everything through', 'That would be fully permeable. Selective means choosing.'], ['lets nothing through', 'Then it would not be permeable at all.'], ['dissolves things it touches', 'Permeable is about what passes through, not about dissolving.']],
  'A selectively permeable membrane lets some things through and keeps others out.');
F('PRM-F02', 'prm', 20, 'Which is the best comparison for a selectively permeable membrane?', 'A bouncer who decides who gets in',
  [['A brick wall that nothing can pass', 'A selectively permeable membrane does let some things through.'], ['An open doorway with nobody guarding it', 'That would let everything through. The membrane is selective.'], ['A sponge that soaks up anything', 'A sponge is not selective. The membrane chooses what passes.']],
  'Like a bouncer or a screen door, the membrane decides who is in and who is out.');
F('PRM-F03', 'prm', 20, 'The cell membrane selects what gets through based on', 'size and polarity',
  [['color and shape', 'Color is not how the membrane selects.'], ['temperature and gravity', 'Those do not decide what crosses. Size and polarity do.'], ['the age of the cell', 'The membrane does not select by age.']],
  'Small things get through (size), and no ions get through (polarity).');
F('PRM-F04', 'prm', 35, 'Why can ions NOT get through the cell membrane on their own?', 'They are charged, so the membrane keeps them out',
  [['They are too hydrophilic to dissolve in the water', 'Hydrophilic things dissolve in water just fine. The problem is the charge.'], ['They are exactly the same size as water particles', 'Size is not the main problem. Polarity keeps ions out.'], ['The membrane lets ions in but never lets them out', 'No ions get through the membrane on their own.']],
  'Ions like K⁺, Na⁺, and Ca²⁺ are charged, so the membrane keeps them out. The membrane selects on polarity.');
F('PRM-F05', 'prm', 20, 'Why can oxygen get through the cell membrane?', 'It is small enough',
  [['It is an ion', 'No ions get through. Oxygen gets through because it is small.'], ['It is too big to stay out', 'Big things are the ones that are kept out.'], ['The cell spends energy to pull it in', 'Oxygen crosses by diffusion, with no energy.']],
  'Water, oxygen, and CO\u2082 are all small enough to pass through.');
F('PRM-F06', 'prm', 20, 'Why can sugar NOT get through the cell membrane on its own?', 'It is too big',
  [['It is too small', 'Small things get through. Sugar is the one that is too big.'], ['It is an ion', 'Sugar is not an ion. It is too big.'], ['It loves water too much to leave it', 'The reason is size, not how much it loves water.']],
  'Sugar and salt can\u2019t get through the membrane because they are too big.');
F('PRM-F07', 'prm', 25, 'Why does a cell need to let some molecules cross its membrane?', 'To take in what it needs, like oxygen, and get rid of waste',
  [['To let all the water out', 'A cell needs to keep its water, not lose it all.'], ['So the cell can stop moving particles completely', 'Particles are always moving. The cell needs a steady exchange.'], ['So the nucleus can leave', 'The nucleus stays inside the cell.']],
  'Cells take in oxygen and nutrients and get rid of waste like CO\u2082, so some things must cross.');
F('PRM-F08', 'prm', 30, 'What would be the problem if a cell membrane let everything through?', 'The cell could not control what was inside it',
  [['The cell would have too much energy', 'Letting everything through does not create energy.'], ['The membrane would become hydrophobic', 'Whether the membrane is hydrophobic does not depend on what passes.'], ['Nothing would be able to diffuse', 'Diffusion would be easy. The problem is the lack of control.']],
  'A membrane that lets everything through is not selective, so the cell loses control of what is inside.');
F('PRM-F09', 'prm', 30, 'What would be the problem if a cell membrane let nothing through?', 'The cell could not take in oxygen or get rid of waste',
  [['The cell would explode from too many particles', 'Nothing would come in, so there would be no extra particles.'], ['The cell would use too much ATP', 'The problem is a lack of exchange, not too much energy.'], ['The cell would lose all its water', 'If nothing could pass, water could not leave either.']],
  'A cell needs oxygen and nutrients, and it needs to remove waste, so it must let some things through.');
F('PRM-F10', 'prm', 25, 'A screen door lets air in but keeps bugs out. Which membrane property is the best match?', 'Selective permeability, because it selects on size',
  [['Fluidity, because it moves around', 'Fluidity is about phospholipids moving. A screen door is about selecting.'], ['Hydrophobic tails, because they hate water', 'The screen door is about what passes, not about water.'], ['Equilibrium, because everything is even', 'Equilibrium is about concentrations. The screen door is a selector.']],
  'A screen door lets small things (air) through and keeps big things (bugs) out, like the membrane.');
F('PRM-F11', 'prm', 45, 'A particle is very small, but it is an ion. Can it get through the cell membrane on its own?', 'No, because no ions get through and the membrane selects on polarity',
  [['Yes, because small things always get through the membrane', 'Size is only one of the two rules. Ions are blocked because of their charge.'], ['Yes, but only if the ion is hydrophobic enough', 'Ions are charged, not hydrophobic. No ions get through on their own.'], ['It depends on the temperature of the solution', 'Temperature does not change which ones are selected.']],
  'The membrane selects on size and polarity. Even a small ion is blocked.');
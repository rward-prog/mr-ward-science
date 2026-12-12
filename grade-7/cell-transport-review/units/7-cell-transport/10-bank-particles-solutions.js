'use strict';
const C = s => s.charAt(0).toUpperCase() + s.slice(1);
const fig = svg => '<div class="figure">' + svg + '</div>';

/* ===== Topic: Particles and diffusion (IDs start with PAR-) ===== */
T('PAR-T1', 'part', 30, 'Which way do particles spread in an open box?', function () {
  const hi = ri(12, 22), lo = ri(2, 7), aHigh = rand() < 0.5;
  const nA = aHigh ? hi : lo, nB = aHigh ? lo : hi;
  const ans = aHigh ? 'From side A to side B' : 'From side B to side A', opp = aHigh ? 'From side B to side A' : 'From side A to side B';
  return {
    prompt: fig(sidesSVG(nA, nB, 'A', 'B', false, 'No barrier. Each dot is a particle.')) + 'There is no barrier in this box. Overall, which way will the particles move?',
    right: ans,
    wrongs: [[opp, 'That is toward the side that is already more crowded. Diffusion moves particles from high concentration to low concentration.'],
             ['They will not move, because they are already in a box', 'Particles are always moving. The crowded side has a higher concentration, so there is a net movement.'],
             ['Equally in both directions, so nothing changes', 'Particles move both ways, but more leave the crowded side, so the net movement is toward the less crowded side.']],
    explain: 'Side ' + (aHigh ? 'A' : 'B') + ' has ' + hi + ' particles and the other side has ' + lo + '. Diffusion moves particles from high concentration to low concentration.',
    meta: { nA: nA, nB: nB, ans: ans }
  };
});
T('PAR-T2', 'part', 35, 'Which diffuses fastest or slowest: gas, liquid, hot, cold', function () {
  const fast = rand() < 0.5, lead = pick(['Mr. Ward releases the same kind of particles in four different places.', 'Four identical sets of particles are let loose in different surroundings.', 'The same smell is released in four places.']);
  const opts = ['a hot gas', 'a cold gas', 'a hot liquid', 'a cold liquid'], ans = fast ? 'a hot gas' : 'a cold liquid';
  const why = { 'a hot gas': 'Gas particles are free to move, and heat makes particles faster, so this is the fastest.', 'a cold gas': 'A gas is fast, but cold means slower particles, so a hot gas beats it.',
    'a hot liquid': 'Heat helps, but particles in a liquid move more slowly than in a gas, so a hot gas beats it.', 'a cold liquid': 'Cold slows the particles and a liquid is slower than a gas, so this is the slowest.' };
  return {
    prompt: lead + ' Which will diffuse the ' + (fast ? 'fastest' : 'slowest') + '?',
    right: C(ans), wrongs: opts.filter(o => o !== ans).map(o => [C(o), fast ? 'Not the fastest. ' + why[o] : 'Not the slowest. ' + why[o]]),
    explain: why[ans] + ' The speed of the particles is the temperature.', meta: { ask: fast ? 'fast' : 'slow', ans: ans }
  };
});
T('PAR-T3', 'part', 40, 'Compare concentration (particles per area)', function () {
  for (let g = 0; g < 300; g++) {
    const n1 = ri(8, 40), a1 = pick([2, 4, 5, 10]), n2 = ri(8, 40), a2 = pick([2, 4, 5, 10]);
    const c1 = n1 / a1, c2 = n2 / a2;
    if (Math.abs(c1 - c2) / Math.max(c1, c2) < 0.25) continue;
    const topA = c1 > c2;
    return {
      prompt: 'Area A has ' + n1 + ' particles in ' + a1 + ' cm\u00b2. Area B has ' + n2 + ' particles in ' + a2 + ' cm\u00b2. Which area has the higher concentration?',
      right: topA ? 'Area A' : 'Area B',
      wrongs: [[topA ? 'Area B' : 'Area A', 'Concentration is how many particles are in a certain area, so divide the particles by the area for each one.'],
               ['They have the same concentration', 'Divide the particles by the area for each one. The two answers are not equal.'],
               ['Whichever area has more particles, no matter its size', 'Concentration depends on both the number of particles and the area they are in.']],
      explain: 'Concentration is particles in a certain area. A: ' + n1 + ' \u00f7 ' + a1 + ' = ' + fmt(c1, 3) + ' per cm\u00b2. B: ' + n2 + ' \u00f7 ' + a2 + ' = ' + fmt(c2, 3) + ' per cm\u00b2.',
      meta: { n1: n1, a1: a1, n2: n2, a2: a2 }
    };
  }
  throw new Error('PAR-T3');
});
F('PAR-F01', 'part', 10, 'Everything is made of ___.', 'particles',
  [['cells', 'Cells are made of particles, and so is everything else, including non-living things.'], ['solutions', 'A solution is one kind of mixture. All matter, solution or not, is made of particles.'], ['membranes', 'A membrane is one structure made of particles. The best answer covers all matter.']],
  'All matter is made of particles, and the particles are always moving.');
F('PAR-F02', 'part', 20, 'What does the speed of the particles tell you?', 'The temperature',
  [['The concentration', 'Concentration is how many particles are in an area, not how fast they move.'], ['The size of the particles', 'Speed does not tell you size. Temperature is the speed of the particles.'], ['The color of the solution', 'Color has nothing to do with particle speed.']],
  'Faster particles mean a higher temperature, and slower particles mean a lower temperature.');
F('PAR-F03', 'part', 20, 'Which statement about particles in gases and liquids is true?', 'The particles move around randomly and give energy to each other',
  [['The particles stay in one spot', 'In gases and liquids the particles move around.'], ['The particles only move when you stir them', 'Particles move on their own. Stirring only speeds up mixing.'], ['The particles move in straight lines toward the low concentration', 'The movement is random. Diffusion is the overall result of that random movement.']],
  'Particles in gases and liquids move randomly and bump into each other, passing energy along.');
F('PAR-F04', 'part', 15, 'Concentration is best described as', 'how many particles are in a certain area',
  [['how fast the particles are moving', 'Speed of the particles is the temperature.'], ['how big each particle is', 'Size is a different property. Concentration counts particles in an area.'], ['how much water is in a cell', 'Concentration is about the particles in an area, not just the amount of water.']],
  'Concentration means how many particles are in a certain area. More crowded means a higher concentration.');
F('PAR-F05', 'part', 15, 'Diffusion is the movement of particles', 'from a high concentration to a low concentration',
  [['from a low concentration to a high concentration', 'That is the reverse. Moving from low to high needs energy and is active transport.'], ['only when a cell spends energy', 'Diffusion is passive. The cell spends no energy.'], ['only through a membrane', 'Diffusion can happen anywhere, like perfume spreading through a room.']],
  'Diffusion moves particles from where they are crowded (high concentration) to where they are not (low concentration).');
F('PAR-F06', 'part', 30, 'What is the cause of diffusion?', 'The particles moving',
  [['The temperature of the room being warm', 'Temperature changes how fast diffusion goes, but the cause is the movement of the particles.'], ['Gravity pulling the particles down', 'Diffusion happens even in outer space with no gravity.'], ['Gas', 'Diffusion happens in liquids too. The cause is the movement of the particles.']],
  'The random movement of the particles causes diffusion. Heat makes it faster, but heat is not the cause.');
F('PAR-F07', 'part', 45, 'Mr. Ward puts a drop of food coloring in a glob of water floating in outer space, with no gravity. What happens?', 'The dye spreads through the whole glob, because the particles move',
  [['The dye stays in one spot, because there is no gravity to pull it down', 'Diffusion does not need gravity. The moving particles spread out on their own.'], ['The dye only goes to the top of the glob', 'There is no top in space, and diffusion spreads particles in every direction.'], ['Nothing happens, because diffusion needs a membrane', 'Diffusion needs no membrane. It needs only particles that move.']],
  'The dye particles and water particles are always moving, so the dye diffuses until it is spread evenly (equilibrium).');
F('PAR-F08', 'part', 25, 'At equilibrium, the concentration is', 'the same everywhere',
  [['highest in the middle', 'At equilibrium the particles are spread evenly.'], ['zero', 'There are still particles. They are just spread evenly.'], ['changing the fastest', 'At equilibrium there is no net change in concentration.']],
  'Diffusion stops making a difference when the particles are evenly spread. That is equilibrium.');
F('PAR-F09', 'part', 45, 'A solution has reached equilibrium. What are its particles doing now?', 'They keep moving, but there is no overall change',
  [['They stop moving, because diffusion is over', 'The particles never stop moving. Only the net movement stops.'], ['They stop moving, but only if the temperature drops', 'Temperature changes their speed, but they still move at equilibrium.'], ['They keep moving, and the concentration keeps getting more uneven', 'At equilibrium the concentration stays even because particles move both ways equally.']],
  'Particles are always moving. At equilibrium, as many cross one way as the other, so nothing changes overall.');
F('PAR-F10', 'part', 35, 'Mr. Ward sprays air freshener at the front of the room. Students at the front smell it first and students at the back smell it later. Why?', 'The particles spread from high concentration at the front to low at the back',
  [['The particles at the back are heavier, so they travel slower', 'The particles are the same everywhere. They spread from where they are crowded to where they are not.'], ['The students at the front are warmer than the students at the back', 'Diffusion depends on particles moving, not on how warm the students are.'], ['The particles only move toward the back wall, never sideways', 'They spread in every direction. More of them move away from the crowded spot.']],
  'The front starts with a high concentration of particles. They diffuse toward the low concentration at the back.');
/* ===== Topic: Solutions (IDs start with SOL-) ===== */
const SOLS = [
  { n: 'a drink mix stirred into water', solute: 'The drink mix', solvent: 'The water', mix: 'The drink' },
  { n: 'hot cocoa powder stirred into milk', solute: 'The cocoa powder', solvent: 'The milk', mix: 'The hot cocoa' },
  { n: 'salt stirred into water', solute: 'The salt', solvent: 'The water', mix: 'The salt water' },
  { n: 'sugar stirred into iced tea', solute: 'The sugar', solvent: 'The tea', mix: 'The sweet tea' },
  { n: 'Jello powder stirred into hot water', solute: 'The Jello powder', solvent: 'The hot water', mix: 'The Jello mixture' },
  { n: 'honey stirred into warm water', solute: 'The honey', solvent: 'The water', mix: 'The honey water' }
];
T('SOL-T1', 'sol', 25, 'Name the solute, solvent, or solution', function () {
  const s = pick(SOLS), ask = pick(['solute', 'solvent', 'solution']);
  const all = { solute: s.solute, solvent: s.solvent, solution: s.mix };
  const names = { solute: 'the solute', solvent: 'the solvent', solution: 'the solution' };
  const expl = { solute: 'The solute is the thing dissolved in the water.', solvent: 'The solvent is the thing that does the dissolving.', solution: 'The solution is the solutes plus the solvent together.' };
  const wrongs = ['solute', 'solvent', 'solution'].filter(x => x !== ask).map(x => [all[x], names[x].replace('the ', 'That is the ') + '. ' + expl[x]]);
  wrongs.push(['Neither one', 'Both ingredients have a job here, and the mixture has a name too.']);
  return { prompt: 'Mr. Ward is making ' + s.n + '. Which one is the ' + ask + '?', right: all[ask], wrongs: wrongs,
    explain: expl[ask] + ' Here that is ' + all[ask].toLowerCase() + '.', meta: { ask: ask, ans: all[ask] } };
});
T('SOL-T2', 'sol', 30, 'Which one is insoluble?', function () {
  const bad = pick(['sand', 'pebbles', 'sawdust']), good = shuffle(['salt', 'sugar', 'drink mix', 'Jello powder', 'honey']).slice(0, 3);
  return { prompt: 'Which of these is insoluble in water, so it will NOT dissolve?', right: C(bad),
    wrongs: good.map(g => [C(g), C(g) + ' dissolves in water, so it is soluble. Insoluble means it does not dissolve.']),
    explain: C(bad) + ' does not dissolve in water. Insoluble means does not dissolve.', meta: { ans: bad } };
});
F('SOL-F01', 'sol', 15, 'A solution is made of', 'solutes plus a solvent',
  [['solvents plus a membrane', 'A membrane is not part of a solution. A solution is solutes plus a solvent.'], ['only water', 'Water can be the solvent, but a solution also has solutes dissolved in it.'], ['only solutes', 'Solutes need a solvent to dissolve in. The two together make the solution.']],
  'Solution = solutes + solvent.');
F('SOL-F02', 'sol', 15, 'Solutes are', 'the things dissolved in the water',
  [['the water the other things dissolve in', 'That is the solvent.'], ['things that never dissolve', 'Those are insoluble. Solutes dissolve.'], ['the whole mixture', 'The whole mixture is the solution.']],
  'Solutes, like salts and sugars, are dissolved in the water.');
F('SOL-F03', 'sol', 20, 'In a solution, the solvent is', 'the substance that does the dissolving',
  [['the substance that gets dissolved', 'That is the solute.'], ['the substance that never dissolves', 'That is insoluble, and it is not a solvent.'], ['the same thing as the solution', 'The solution is the solvent plus the solutes together.']],
  'The solvent does the dissolving. In cells, the solvent is water.');
F('SOL-F04', 'sol', 15, 'Salts and sugars are examples of', 'solutes',
  [['solvents', 'In cells the solvent is water. Salts and sugars are what dissolve in it.'], ['phospholipids', 'Phospholipids are the molecules of the membrane, not things dissolved in water.'], ['insoluble things', 'Salts and sugars dissolve in water, so they are soluble.']],
  'Salts and sugars dissolve in water, so they are solutes.');
F('SOL-F05', 'sol', 20, 'Insoluble means', 'does not dissolve',
  [['dissolves very fast', 'That would be the opposite.'], ['is the water in a solution', 'The water is the solvent. Insoluble means does not dissolve.'], ['has a low concentration', 'Insoluble is about dissolving, not about concentration.']],
  'If something is insoluble, it does not dissolve, so it cannot be a solute.');
F('SOL-F06', 'sol', 35, 'Murphy drops a handful of sand into a bowl of water. Which statement is true?', 'The sand is not a solute, because it does not dissolve',
  [['The sand is the solute and the water is the solvent', 'A solute must dissolve. Sand does not, so it is insoluble.'], ['The sand is the solvent', 'The solvent is what does the dissolving. Sand dissolves nothing.'], ['The sand and water make a solution', 'A solution needs the solute to dissolve. Sand just sits in the water.']],
  'Sand is insoluble. Because it does not dissolve, it is not a solute and the mixture is not a solution.');
F('SOL-F07', 'sol', 40, 'A solution is labeled 15% solutes. What does that tell you?', '15% of the solution is dissolved solutes',
  [['The solution is 15% water and 85% solutes', 'The percent describes the solutes. The rest of the solution is the solvent.'], ['The solution is insoluble, so nothing dissolved in it', 'Insoluble things do not dissolve. A solution has dissolved solutes.'], ['The solution has exactly 15 particles in it', 'A percent is not a particle count. It describes how much of the solution is solutes.']],
  'A 15% solutes label tells you the concentration of the solutes. Compare these percents to find tonicity.');
F('SOL-F08', 'sol', 35, 'Mr. Ward stirs two spoons of sugar into one cup of tea and one spoon of sugar into a second cup. Which is true?', 'The first cup has the higher concentration of solute',
  [['The second cup has the higher concentration of solute', 'The first cup has more sugar in the same amount of tea, so it is more concentrated.'], ['The cups have the same concentration of solute', 'Different amounts of sugar in the same amount of tea means different concentrations.'], ['The first cup has less solvent only because it is sweeter', 'The solvent amount is the same. The first cup has more solute.']],
  'More solute in the same amount of solvent means a higher concentration.');
F('SOL-F09', 'sol', 25, 'In salt water, which of these is the solvent?', 'The water',
  [['The salt', 'The salt dissolves, so it is the solute.'], ['The salt water', 'The salt water is the whole mixture, the solution.'], ['Neither', 'Water is the solvent in salt water.']],
  'Water does the dissolving in salt water, so water is the solvent.');

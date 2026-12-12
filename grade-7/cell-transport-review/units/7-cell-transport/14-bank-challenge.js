'use strict';
/* ===== Challenge (beyond the test). Tracked separately. IDs start with CH- ===== */
F('CH-F01', 'chal', 60, 'A plant cell and an animal cell are both put in pure water. The animal cell can burst, but the plant cell does not. Why?', 'The plant cell has a strong cell wall that holds it back',
  [['The plant cell membrane does not let any water through', 'Water crosses the plant cell membrane just like any other. The wall is what protects it.'], ['The plant cell has more solutes than any animal cell could have', 'The reason is the cell wall, not the amount of solutes.'], ['Pure water is isotonic to plant cells, so nothing happens', 'Pure water is hypotonic to the plant cell, and water does rush in. The wall stops the cell from bursting.']],
  'Water rushes into the plant cell, but the cell wall pushes back, so the cell gets firm instead of bursting.');
F('CH-F02', 'chal', 65, 'What keeps a well-watered plant standing up straight?', 'Water pressure inside its cells (turgor pressure)',
  [['The cell membranes freezing in place', 'Membranes stay fluid. The firmness comes from water pressure.'], ['Plasmolysis in every cell of the plant', 'Plasmolysis makes cells pull away from the cell wall, and the plant wilts.'], ['Hypertonic soil water pulling water out of the roots', 'That would dry the plant out and make it droop.']],
  'Cells full of water press out against their walls. That pressure is called turgor pressure, and it makes the plant firm.');
F('CH-F03', 'chal', 60, 'A limp celery stick is put in plain water and becomes crisp again. Why?', 'Water moved into its cells, so turgor pressure came back',
  [['Water moved out of its cells, so they got stiffer and crisper', 'Losing water makes celery limp, not crisp.'], ['The celery cells took in solutes from the plain water', 'Plain water has almost no solutes. It is the water that moves.'], ['The plain water is hypertonic to the celery cells', 'Hypertonic would pull water out, and the celery would get limper.']],
  'Plain water is hypotonic to the celery cells, so water rushes in and pushes the cells firm again.');
F('CH-F04', 'chal', 75, 'A freshwater paramecium lives in water that is hypotonic to its cell. Water keeps flowing in. How does it avoid bursting?', 'A contractile vacuole pumps the extra water back out, using energy',
  [['It has a cell wall like a plant, which stops all water', 'Paramecia have no cell wall. They use a contractile vacuole.'], ['Osmosis stops once the cell is full', 'Water keeps coming in, so the cell has to push it out.'], ['It makes its membrane impermeable to water', 'The membrane is still permeable to water. The vacuole does the work.']],
  'The contractile vacuole collects extra water and pushes it out. Moving water out against the flow costs energy.');
F('CH-F05', 'chal', 70, 'Some cells have water channel proteins called aquaporins that let water cross very fast. This is still', 'osmosis, because it is the diffusion of water, and it needs no energy',
  [['active transport, because a protein is involved in the movement', 'Having a protein does not make transport active. The water is still going with its gradient.'], ['endocytosis, because the cell surrounds the water particles', 'Water goes through the channel. The cell does not surround it.'], ['diffusion of solutes through the channel, not of water at all', 'Aquaporins are for water.']],
  'Aquaporins give water a faster path, but the movement is still osmosis and the cell spends no energy.');
F('CH-F06', 'chal', 65, 'A person lost at sea drinks seawater. Why does that make dehydration worse?', 'Seawater is hypertonic to the body\u2019s cells, so water leaves the cells',
  [['Seawater is hypotonic to the body\u2019s cells, so water rushes in', 'Seawater has far more solutes than the body\u2019s cells.'], ['Seawater is isotonic, so it does nothing', 'Seawater is much saltier than the body\u2019s cells.'], ['Salt cannot dissolve in the body', 'Salt dissolves easily. The problem is the high concentration.']],
  'The salty water has more solutes than the cells, so water goes out of the cells toward the salt.');
F('CH-F07', 'chal', 80, 'In reverse osmosis, high pressure pushes salty water through a membrane to make fresh water. Why is it called reverse?', 'It forces water from the side with more solutes to the side with fewer',
  [['The membrane is turned around so it faces the other way', 'It is the direction of the water that is reversed, not the membrane.'], ['The solutes cross the membrane instead of the water crossing', 'The membrane still blocks the solutes. Water crosses.'], ['The water moves with its gradient, but much faster than before', 'The water is forced against its gradient, which needs energy.']],
  'Normal osmosis moves water toward more solutes. Pressure can force it the other way.');
F('CH-F08', 'chal', 75, 'Animal cell membranes also contain cholesterol. What does it help do?', 'Keep the membrane from being too fluid or too stiff',
  [['Make the membrane hydrophilic all the way through', 'The middle of the membrane stays hydrophobic.'], ['Let ions cross freely', 'Ions are still blocked on their own.'], ['Turn the membrane into a cell wall', 'Cholesterol does not make a wall. It helps with fluidity.']],
  'Cholesterol sits between the phospholipids and keeps the membrane flexible but not floppy.');
T('CH-T1', 'chal', 70, 'Percent change in mass of an egg', function () {
  for (let g = 0; g < 300; g++) {
    const start = pick([40, 60, 80, 120]), pct = pick([5, 10, 15, 20, 25, 30, 40]), up = rand() < 0.5;
    const delta = start * pct / 100, end = up ? start + delta : start - delta;
    const lbl = v => (up ? 'An increase of ' : 'A decrease of ') + v + '%';
    const right = lbl(pct), alt = [lbl(fmt(100 * delta / end, 2)), lbl(fmt(delta, 3)), lbl(fmt(100 * end / start, 3))];
    if (new Set([right].concat(alt)).size < 4) continue;
    return { prompt: 'A shell-free egg has a mass of ' + start + ' g before it goes in ' + (up ? 'vinegar' : 'corn syrup') + ' and ' + end + ' g after. What is the percent change in its mass?', right: right,
      wrongs: [[alt[0], 'The change must be divided by the starting mass, not the final mass.'], [alt[1], 'That is the change in grams. Divide by the starting mass and multiply by 100 to get a percent.'], [alt[2], 'That is the final mass as a percent of the starting mass. The change is the difference from 100%.']],
      explain: 'Percent change = (final \u2212 start) \u00f7 start \u00d7 100 = (' + end + ' \u2212 ' + start + ') \u00f7 ' + start + ' \u00d7 100 = ' + (up ? '+' : '\u2212') + pct + '%.', meta: { start: start, end: end, pct: pct, up: up } };
  }
  throw new Error('CH-T1');
});
T('CH-T2', 'chal', 80, 'Estimate where a gummi bear is isotonic', function () {
  for (let g = 0; g < 500; g++) {
    const m1 = pick([20, 30, 40]), c2 = pick([5, 10, 15, 20]), m2 = -pick([10, 20, 30]);
    const c0 = c2 * m1 / (m1 - m2);
    if (c0 <= 0 || c0 >= c2 || Math.round(c0 * 2) !== c0 * 2) continue;
    const vals = [c0, c2 / 2, c2, Math.abs(m2) / 2];
    if (new Set(vals.map(v => fmt(v, 3))).size < 4) continue;
    const lbl = v => 'About ' + fmt(v, 3) + '% salt';
    return { prompt: 'Murphy\u2019s gummi bears gained ' + m1 + '% in mass in distilled water (0% salt) and lost ' + Math.abs(m2) + '% in ' + c2 + '% salt water. Assuming the change is a straight line, about what salt concentration gives 0% change (isotonic to the bear)?', right: lbl(c0),
      wrongs: [[lbl(c2 / 2), 'That is the halfway point between the two salt concentrations. The two changes are not the same size, so the zero point is not halfway.'], [lbl(c2), 'At ' + c2 + '% the bear still lost mass. The zero point is lower.'], [lbl(Math.abs(m2) / 2), 'That uses a mass change as if it were a salt concentration. Use the straight line between the two data points.']],
      explain: 'The line drops ' + (m1 - m2) + ' points over ' + c2 + '% salt. It starts at +' + m1 + ', so it hits zero at ' + c2 + ' \u00d7 ' + m1 + ' \u00f7 ' + (m1 - m2) + ' = ' + fmt(c0, 3) + '% salt.', meta: { m1: m1, m2: m2, c2: c2, c0: c0 } };
  }
  throw new Error('CH-T2');
});

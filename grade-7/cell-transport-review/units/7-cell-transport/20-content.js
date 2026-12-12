'use strict';
/* ======================= STUDY NOTES (vocabulary matches the unit notes) ======================= */
const NOTES = {
  part: [
    'Everything is made of <b>particles</b>. The <b>speed of the particles is the temperature</b>: hotter means faster.',
    'In gases and liquids, particles can move around. The movement is random, and the particles give energy to each other.',
    '<b>Concentration</b> is how many particles are in a certain area.',
    '<b>Diffusion</b> is particles moving from a <b>high concentration</b> to a <b>low concentration</b>. Moving that way is going with the <b>concentration gradient</b>.',
    'What causes diffusion? <b>The particles moving.</b> Heat only makes it faster. Gas diffuses faster than liquid, and a hotter gas diffuses fastest.',
    'Diffusion stops making a difference at <b>equilibrium</b>. <b>The particles do not stop moving at equilibrium.</b> They move both ways equally, so nothing changes overall.',
    'Diffusion does not need gravity. A drop of food coloring in a glob of water in outer space would still spread out.'
  ],
  sol: [
    '<b>Solution = solutes + solvent.</b>',
    '<b>Solutes</b> are the things dissolved in the water, like salts and sugars.',
    'The <b>solvent</b> is the thing doing the dissolving. In cells it is water.',
    'The powder you stir into the water (lemonade, Jello) is the solute. The water is the solvent. The whole mixture is the solution.',
    '<b>Insoluble</b> means it does not dissolve. Sand in water is insoluble, so sand is not a solute.'
  ],
  bil: [
    'Water is <b>polar</b>.',
    'A <b>phospholipid</b> has two parts. The <b>head</b> is the <b>phosphate group</b>: it is polar and <b>hydrophilic</b>, so it loves water. The <b>tail</b> is the <b>lipid</b>: it is nonpolar and <b>hydrophobic</b>, so it hates water.',
    'Water on greasy hands beads up because grease is nonpolar and water is polar.',
    'The <b>phospholipid bilayer</b> is two layers of phospholipids. The heads face the water on both sides, and the tails hide in the middle.',
    'The bilayer is <b>fluid</b>: the phospholipids can move around.'
  ],
  prm: [
    'The cell membrane is <b>selectively permeable</b>: it only lets some things through. Think of a bouncer or a screen door.',
    'It selects on <b>size</b>: it lets small things through. It also selects on <b>polarity</b>: no ions get through.',
    '<b>Yes (small enough):</b> water, oxygen, CO\u2082.',
    '<b>No (too big):</b> sugar and salt can\u2019t get through. <b>No ions</b> get through: K\u207a, Na\u207a, Ca\u00b2\u207a.',
    'Cells want molecules to cross the membrane so they can take in what they need (like oxygen and nutrients) and get rid of waste.'
  ],
  osm: [
    '<b>Osmosis</b> is the diffusion of water. Water goes from a higher concentration of water to a lower concentration of water.',
    '<b>Water will always cross the membrane.</b> The solutes (sugar, salt, ions) are the ones that can\u2019t.',
    'More solutes means a lower concentration of water. So water moves <b>toward the side with more solutes</b>.',
    'Osmosis can happen in plant cells too.',
    'Diffusion across a membrane only happens if the particle can get through.'
  ],
  ton: [
    '<b>Isotonic:</b> the same concentration of solutes outside the cell. Water moves in and out equally. IV fluid is isotonic, so it won\u2019t dehydrate or explode your cells.',
    '<b>Hypotonic:</b> less solute outside the cell (like pure water). Water rushes into the cell.',
    '<b>Hypertonic:</b> more solutes in the solution. Water rushes out of the cell.',
    'To name the solution, compare the % solutes <b>outside</b> with the % solutes <b>inside</b> the cell. Example: cell 20% inside, solution 30% outside: more outside, so hypertonic, so water rushes out.',
    'Examples: salt water compared to your body (hypertonic), IV fluid (isotonic).',
    '<b>Trick:</b> hypo = less, hyper = more (solutes in the solution).'
  ],
  lab: [
    '<b>Egg lab:</b> vinegar dissolves the shell. The egg got bigger because water moved into it (osmosis). In corn syrup the egg got smaller because water moved out. Sugar was too big to cross the membrane, so it stayed outside.',
    'To return a shrunken egg to normal size, put it in a hypotonic solution, like pure water.',
    '<b>Gummi bear lab:</b> the bear got bigger in the 4% salt water. Water moved in, so the salt water was hypotonic to the bear.',
    '<b>Red onion lab:</b> in a hypertonic solution water left the cells, and the cell pulled away from the cell wall. That is <b>plasmolysis</b>.',
    'Reading labs: <b>bigger = water moved in. Smaller = water moved out.</b>'
  ],
  trn: [
    '<b>Passive transport:</b> no energy spent by the cell, and it goes with the gradient. Osmosis, diffusion, and facilitated diffusion.',
    '<b>Active transport:</b> energy spent by the cell (ATP), and it goes against the gradient. The protein pump and endocytosis.',
    '<b>Facilitated diffusion:</b> uses <b>carrier proteins</b>, which are like hallways that let things through. No energy.',
    '<b>Protein pump:</b> pumps things, forcing them from low concentration to high concentration, just like a boat pump. It uses energy.',
    '<b>Endocytosis:</b> the cell surrounds and consumes something.',
    'Quick check: <b>Does it spend energy? Does it go against the gradient?</b> If yes, it is active.'
  ],
  chal: [
    'A <b>cell wall</b> surrounds plant cells. When water rushes into a plant cell, the wall pushes back, so the cell gets firm instead of bursting. That water pressure is called <b>turgor pressure</b>, and it holds plants up.',
    'A wilted plant has lost water. Put it in water (hypotonic) and the cells fill up and become firm again.',
    'Freshwater single-celled organisms like the paramecium pump extra water out with a <b>contractile vacuole</b>.',
    '<b>Aquaporins</b> are water channel proteins. Water can still cross without them, but they make it faster.',
    '<b>Reverse osmosis:</b> pressure forces water from the side with more solutes to the side with fewer. It is used to make fresh water from sea water.',
    'Animal cell membranes also have <b>cholesterol</b>, which helps keep the membrane from being too fluid or too stiff.'
  ],
  sadv: [
    '<b>Osmolarity</b> counts every dissolved particle: osmolarity = i \u00d7 molarity. NaCl makes 2 particles (i = 2), CaCl\u2082 makes 3, and glucose makes 1.',
    '<b>Tonicity depends on solutes that cannot cross the membrane.</b> A solution can have the same osmolarity as a cell but not be isotonic if its solute crosses (like urea).',
    '<b>Water potential:</b> \u03a8 = \u03a8s + \u03a8p (solute potential plus pressure potential). Water moves toward the lower (more negative) \u03a8.',
    '<b>Solute potential:</b> \u03a8s = \u2212iCRT, with R = 0.00831 L\u00b7MPa/(mol\u00b7K) and T in kelvin.',
    'The <b>sodium-potassium pump</b> moves 3 Na\u207a out and 2 K\u207a in per ATP. <b>Secondary active transport</b> uses a gradient like that to move another molecule.',
    '<b>Fick\u2019s law:</b> diffusion is faster with more surface area and a bigger concentration difference, and slower across a thicker membrane. Carrier proteins can <b>saturate</b>.'
  ]
};

/* ======================= TEST TIPS ======================= */
const TIPS = [
  ['Compare the solutes first', 'For tonicity, write the % solutes outside and inside the cell side by side. Whichever is bigger tells you everything else.'],
  ['Hypo is less, hyper is more', 'Hypo means less solute in the solution, so water rushes in. Hyper means more solutes in the solution, so water rushes out. Iso means the same.'],
  ['Water follows the solutes', 'Water moves toward the side with more solutes, because that side has a lower concentration of water. Water will always cross the membrane.'],
  ['Particles never stop moving', 'If an answer says particles stop at equilibrium, cross it out. They keep moving. There is just no overall change.'],
  ['Active or passive? Ask two questions', 'Does the cell spend energy (ATP)? Does it go against the gradient? If yes to either, it is active. If no, it is passive.'],
  ['Read the lab backwards', 'Bigger means water moved in, so the solution was hypotonic. Smaller means water moved out, so it was hypertonic.'],
  ['Define the words you use', 'When a question says \u201cuse vocabulary AND define the words,\u201d write the word, then a short meaning right after it: \u201cdiffusion, which is particles moving from high to low concentration.\u201d'],
  ['Answer every part', 'If a question has two parts (like \u201ctwo ways\u201d or \u201cuse OSMOSIS and a tonicity word\u201d), underline the parts and make sure each one is answered.'],
  ['Small and uncharged get through', 'Size and polarity are the two rules of the membrane. Water, oxygen, and CO\u2082 are small enough. Sugar is too big, and no ions get through on their own.'],
  ['For diagrams, count first', 'Find the numbers or count the dots before you decide. Then say which side is higher and which way things should go.']
];

/* ======================= WRITTEN-RESPONSE PRACTICE (ungraded) ======================= */
const WRITTEN = [
  { title: 'Selective permeability at an airport',
    prompt: 'Explain how the security checkpoint at an airport is selectively permeable. Use the idea of what gets through and what does not.',
    approaches: ['Say what \u201cselectively permeable\u201d means, then match it to the checkpoint.', 'Give one thing that gets through and one that does not.', 'Compare it to the cell membrane\u2019s two rules: size and polarity.'],
    sample: 'Something is <b>selectively permeable</b> if it only lets some things through. The airport checkpoint is selective because passengers with a ticket can go through, but people without one and prohibited items are kept out. A cell membrane does the same thing: small particles like water, oxygen, and CO\u2082 get through, but sugar is too big and ions are charged, so they are kept out.',
    why: ['It defines the key term first.', 'It gives both sides: what gets through and what does not.', 'It connects back to the cell membrane.'] },
  { title: 'Two ways to get sugar inside',
    prompt: 'Sugar is outside a cell and is too big to cross the cell membrane. Give two ways the sugar could get inside the cell. Use appropriate vocabulary AND define the words you use.',
    approaches: ['Think about transport that uses proteins and transport that engulfs.', 'For each way, say whether the cell spends energy and which way the sugar goes compared with the gradient.', 'Define each vocabulary word right after you use it.'],
    sample: 'One way is <b>facilitated diffusion</b>, which is diffusion that uses carrier proteins like hallways. It is passive, so the cell spends no energy, and the sugar goes from high concentration to low concentration. A second way is <b>endocytosis</b>, which is when the cell surrounds and consumes something. It is active transport, so the cell spends energy (ATP). (A <b>protein pump</b> would also work if the sugar had to go from low to high concentration.)',
    why: ['It names two clear methods.', 'Each word is defined the moment it is used.', 'It says which is passive and which is active.'] },
  { title: 'Seawater on a garden',
    prompt: 'After a storm, ocean water floods a garden and the plants wilt and die. Explain why. Use the term OSMOSIS and one of: HYPOTONIC, HYPERTONIC, ISOTONIC.',
    approaches: ['Compare the solutes in the seawater with the solutes inside the root cells.', 'Say which way the water moves and what that does to the cells.', 'Use the tonicity word and osmosis in the same sentence.'],
    sample: 'Ocean water has more solutes than the plant\u2019s root cells, so it is <b>hypertonic</b>. Water moves out of the root cells toward the salt by <b>osmosis</b> (the diffusion of water). The cells lose water, so the plant wilts and dies.',
    why: ['It uses both required terms correctly.', 'It compares the solutes outside and inside.', 'It follows the water and ends with what happens to the plant.'] },
  { title: 'The gummi bear that grew',
    prompt: 'A gummi bear is put in distilled water and gets much bigger. Explain what happened, using the words OSMOSIS, SOLUTE, and HYPOTONIC.',
    approaches: ['Say what the distilled water has (and does not have) compared with the bear.', 'Say which way the water moved.', 'Connect it to the size change.'],
    sample: 'Distilled water has no <b>solutes</b>, but the gummi bear has a lot, so the water is <b>hypotonic</b> to the bear. Water moved into the bear by <b>osmosis</b>, which is the diffusion of water, so the bear got bigger.',
    why: ['It uses all three words in a sentence that makes sense.', 'It says which way the water went.', 'It ties the movement to the size change.'] },
  { title: 'Why not all of the oxygen?',
    prompt: 'When you breathe in, only some of the oxygen in your lungs moves into your blood. Why does that make sense? Use the words DIFFUSION and EQUILIBRIUM.',
    approaches: ['Describe which way oxygen moves and why.', 'Explain what happens as the concentrations get closer.', 'Say whether the cell spends energy.'],
    sample: 'Oxygen moves by <b>diffusion</b> from a high concentration in the lungs to a low concentration in the blood. As oxygen moves, the two concentrations get closer. At <b>equilibrium</b> the concentrations are the same, so there is no more overall movement. That is why the blood does not take all of it.',
    why: ['It names the direction of movement.', 'It uses equilibrium to explain why it stops.', 'It stays with the passive idea: no energy is needed.'] },
  { title: 'Fix the claim',
    prompt: 'A student says: \u201cThe egg got bigger in vinegar because vinegar particles moved into the egg.\u201d Is she right? Explain what really happened.',
    approaches: ['Decide if the claim is right or wrong.', 'Say what actually moved and why.', 'Use osmosis and a tonicity word.'],
    sample: 'She is not quite right. It was mostly <b>water</b> that moved into the egg, not vinegar particles. The vinegar has fewer solutes than the egg, so it is hypotonic to the egg. Water moved in by osmosis, and that made the egg bigger.',
    why: ['It corrects the claim politely and clearly.', 'It says what really moved.', 'It uses osmosis and hypotonic correctly.'] }
];

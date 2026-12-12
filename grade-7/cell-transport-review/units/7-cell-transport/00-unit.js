'use strict';
/* ======================= UNIT DEFINITION =======================
   Everything unit-specific that is not a question. */
const UNIT = {
  id: 'cell-transport', grade: 7, codePrefix: 'G7CT',
  title: 'The Cell Membrane and Tonicity',
  subtitle: 'Membranes, mixtures, particles, osmosis, and cellular transport',
  retired: ['TON-F08'],   // pruny-fingers question, hidden at the teacher's request (ID stays reserved)
  minShow: 10,          // fewer attempts than this: "not enough data yet"
  minTrust: 20,         // about this many attempts and the score is mostly real data
  k: 20,                // prior weight in the difficulty blend
  quizOpt: { title: 'A study set', text: 'Practice a quiz-sized group of related topics.', pick: 'Which study set?' },
  topics: [
    { id: 'part', name: 'Particles and diffusion', idea: 'Everything is made of particles, and they are always moving. The speed of the particles is the temperature. Diffusion is particles moving from a high concentration to a low concentration. It stops at equilibrium, but the particles keep moving.' },
    { id: 'sol',  name: 'Solutions', idea: 'A solution is solutes plus a solvent. The solutes are the things dissolved (salts and sugars). The solvent does the dissolving, usually water. Insoluble means it does not dissolve.' },
    { id: 'bil',  name: 'Phospholipids and the bilayer', idea: 'A phospholipid has a head (the phosphate group) that is polar and hydrophilic, so it loves water. Its tail (the lipid) is nonpolar and hydrophobic, so it hates water. The bilayer is two layers of phospholipids, and it is fluid.' },
    { id: 'prm',  name: 'Selective permeability', idea: 'The cell membrane is selectively permeable: it only lets some things through, like a bouncer. It selects on size (it lets small things through) and on polarity (no ions get through). Water, oxygen, and CO\u2082 get through. Sugar, salt, and ions do not.' },
    { id: 'osm',  name: 'Osmosis', idea: 'Osmosis is the diffusion of water across a membrane. Water goes from a higher concentration of water to a lower concentration of water, which is toward the side with more solutes. Water will always cross the membrane.' },
    { id: 'ton',  name: 'Tonicity', idea: 'Isotonic: the same concentration of solutes outside the cell. Hypotonic: less solute outside the cell, so water rushes in. Hypertonic: more solutes in the solution, so water rushes out.' },
    { id: 'lab',  name: 'Labs', idea: 'In the labs, water followed the solutes. The egg and the gummi bear got bigger when water moved in (a hypotonic solution) and shrank when water moved out (a hypertonic solution). Plasmolysis is when the cell pulls away from the cell wall.' },
    { id: 'trn',  name: 'Active and passive transport', idea: 'Passive transport spends no energy and goes with the gradient: diffusion, osmosis, and facilitated diffusion (carrier proteins). Active transport spends energy (ATP) and goes against the gradient: the protein pump and endocytosis.' }
  ],
  chal: { id: 'chal', name: 'Challenge', idea: 'This goes beyond the test, but it\u2019s good to know!', banner: 'This goes beyond the test, but it\u2019s good to know!' },
  sadv: { id: 'sadv', name: 'Super Advanced', idea: 'High school and college biology. Far beyond the test.', banner: 'Super Advanced: high school and college level. Far beyond the test, so don\u2019t worry if it feels hard. Tracked separately.' },
  quizzes: [
    { id: 's1', name: 'Set 1: Particles, diffusion, and solutions', topics: ['part', 'sol'] },
    { id: 's2', name: 'Set 2: The cell membrane', topics: ['bil', 'prm'] },
    { id: 's3', name: 'Set 3: Osmosis and tonicity', topics: ['osm', 'ton'] },
    { id: 's4', name: 'Set 4: Labs and transport', topics: ['lab', 'trn'] }
  ],
  /* mock test: same topic mix as the real test, in unit order. keyTerms:false hides the Key Terms button during the mock test. */
  mock: { minutes: 30, keyTerms: false, blueprint: [
    { t: 'part', n: 2 }, { t: 'sol', n: 2 }, { t: 'bil', n: 2 }, { t: 'prm', n: 2 },
    { t: 'osm', n: 3 }, { t: 'ton', n: 4 }, { t: 'lab', n: 2 }, { t: 'trn', n: 3 }
  ] },
  /* Key Terms: [term, meaning, optional list of lowercase words that make it show up as "in this question"] */
  terms: [
    ['Particle', 'Everything is made of particles. They are always moving, and their speed is the temperature.', ['particle']],
    ['Concentration', 'How many particles are in a certain area.', ['concentrat']],
    ['Diffusion', 'Particles moving from a high concentration to a low concentration.', ['diffus']],
    ['Concentration gradient', 'The difference in concentration from one place to another. Diffusion goes down (with) the gradient.', ['gradient']],
    ['Equilibrium', 'Where diffusion stops making a difference: the concentration is the same everywhere. The particles do not stop moving (dynamic equilibrium).', ['equilibrium']],
    ['Solution', 'Solutes plus a solvent.', ['solution']],
    ['Solute', 'The things dissolved in the water, like salts and sugars.', ['solute']],
    ['Solvent', 'The thing that does the dissolving. In the cell it is water.', ['solvent']],
    ['Insoluble', 'Does not dissolve.', ['insoluble', 'dissolve']],
    ['Polar', 'Has charged ends. Water is polar.', ['polar']],
    ['Nonpolar', 'Not charged. Mixes poorly with water.', ['nonpolar']],
    ['Hydrophilic', 'Loves water (the polar phosphate head).', ['hydrophil']],
    ['Hydrophobic', 'Hates water (the nonpolar lipid tail).', ['hydrophob']],
    ['Phospholipid', 'The molecule that makes the membrane: a phosphate head and a lipid tail.', ['phospholipid']],
    ['Phospholipid bilayer', 'Two layers of phospholipids. It is fluid.', ['bilayer']],
    ['Selectively permeable', 'Only lets some things through, like a bouncer or a screen door. It selects on size and polarity.', ['selective', 'permeab']],
    ['Ion', 'A charged particle, like K\u207a, Na\u207a, or Ca\u00b2\u207a. Ions do not get through the membrane on their own.', [' ion', 'ions']],
    ['Osmosis', 'The diffusion of water. Water moves from a higher concentration of water to a lower concentration of water.', ['osmosis']],
    ['Isotonic', 'The same concentration of solutes outside the cell. Water moves in and out equally. IV fluid is isotonic.', ['isotonic']],
    ['Hypotonic', 'Less solute outside the cell. Water rushes into the cell.', ['hypotonic']],
    ['Hypertonic', 'More solutes in the solution. Water rushes out of the cell.', ['hypertonic']],
    ['Plasmolysis', 'When the cell pulls away from the cell wall.', ['plasmolysis']],
    ['Passive transport', 'No energy spent by the cell, and it goes with the gradient: osmosis, diffusion, facilitated diffusion.', ['passive']],
    ['Active transport', 'Energy spent by the cell, and it goes against the gradient: the protein pump and endocytosis.', ['active transport', 'atp', 'energy']],
    ['Facilitated diffusion', 'Diffusion with help from carrier proteins, like hallways that let things through.', ['facilitated', 'carrier']],
    ['Protein pump', 'Pumps things from low concentration to high concentration, like a boat pump. It uses energy.', ['pump']],
    ['Endocytosis', 'The cell surrounds and consumes something.', ['endocytosis']],
    ['ATP', 'The energy the cell spends on active transport.', ['atp']]
  ]
};
UNIT.topicById = {}; UNIT.topics.forEach(t => UNIT.topicById[t.id] = t); UNIT.topicById.chal = UNIT.chal; UNIT.topicById.sadv = UNIT.sadv;

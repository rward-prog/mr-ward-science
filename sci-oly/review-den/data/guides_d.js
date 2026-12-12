/* Study guides, part D: events that allow no notes, so there is no sample sheet (page 0 = site only). */
window.GUIDES = window.GUIDES || {};
Object.assign(window.GUIDES, {

  codebusters: {
    what: 'Study Guide',
    summary: 'You decode secret messages. A team of 3 splits the test, so everyone should be fast on the easy ciphers and know who takes the hard ones. Nothing may be brought in, but the supervisor hands out a resource sheet with tables like Morse, Porta and Atbash.',
    sections: [
      { id: 'caesar', title: 'Caesar (shift) cipher', page: 0,
        must: 'Every letter moves the same number of places.',
        blocks: [['b', 'Try all 25 shifts or match a common short word (A, THE, AND). To decode a shift of +3, move each letter back 3.']] },
      { id: 'atbash', title: 'Atbash cipher', page: 0,
        must: 'The alphabet is flipped: A and Z swap, B and Y swap.',
        blocks: [['b', 'It is its own inverse, so encoding and decoding are the same steps. The table is on the supervisor\'s sheet.']] },
      { id: 'aristocrat', title: 'Aristocrats and Patristocrats', page: 0,
        must: 'One cipher letter stands for one plain letter; solve with letter counts and patterns.',
        blocks: [['b', '**Aristocrat:** word spaces are kept. Look for one-letter words (A, I), THE, AND, and double letters (LL, EE, SS).',
          '**Patristocrat:** the same cipher with no spaces, in blocks of five. Look for common endings (ING, TION) and common letters (E, T, A, O).',
          '**K1:** the cipher alphabet starts with a keyword. Once you find a few letters you may spot the keyword. Use the trainer on the Games tab.']] },
      { id: 'baconian', title: 'Baconian cipher', page: 0,
        must: 'Each letter becomes a five-symbol group of two kinds (A and B).',
        blocks: [['b', 'Group the message into fives, write A or B for each symbol, then look up the letter. The mapping is on the resource sheet.']] },
      { id: 'xenocrypt', title: 'Xenocrypt', page: 0,
        must: 'An Aristocrat written in Spanish.',
        blocks: [['b', 'Spanish letter patterns differ: very common E, A, O, S, and words like DE, LA, QUE, EL, EN. Words often end in A, O, S, or E.']] },
      { id: 'morse', title: 'Fractionated Morse', page: 0,
        must: 'Letters become Morse code with X as a separator, then are re-grouped into threes.',
        blocks: [['b', 'Each group of three symbols (dot, dash, X) stands for one cipher letter. Reverse the table to get Morse back, split on the separators, then decode the Morse.']] },
      { id: 'porta', title: 'Porta cipher', page: 0,
        must: 'A keyword picks one of 13 reciprocal alphabets.',
        blocks: [['b', 'Use the Porta table on the sheet: find the key letter, then swap the message letter using that row. Encoding and decoding are the same steps.']] },
      { id: 'columnar', title: 'Complete columnar transposition', page: 0,
        must: 'The letters are the same, just rearranged by columns.',
        blocks: [['b', 'Write the ciphertext in columns of the right length, reorder the columns using the key, then read across the rows.']] },
      { id: 'nihilist', title: 'Nihilist cipher', page: 0,
        must: 'A Polybius square turns letters into numbers, then a key is added.',
        blocks: [['b', 'Subtract the key numbers from the ciphertext numbers, then use the square to turn the coordinates back into letters.']] },
      { id: 'checker', title: '5x5 Checkerboard', page: 0,
        must: 'Each letter is replaced by its row and column labels.',
        blocks: [['b', 'Read the message in pairs of label letters and look each pair up in the grid.']] },
      { id: 'homophonic', title: 'Homophonic cipher', page: 0,
        must: 'Common letters have more than one cipher symbol.',
        blocks: [['b', 'Frequency counts are flatter, so rely on patterns and common words.']] },
      { id: 'cryptarithm', title: 'Cryptarithms', page: 0,
        must: 'Math puzzles where each letter is a different digit.',
        blocks: [['b', 'Leading letters cannot be zero. Start with the column that has the most constraints, such as carries.']] }
    ]
  },

  experimentaldesign: {
    what: 'Study Guide',
    summary: 'In about 50 minutes you design a fair test with the materials you are given, run it, and write a report. Work in this order: identify the variables, plan trials, collect data, graph, conclude. Bring goggles and writing tools only.',
    sections: [
      { id: 'variables', title: 'Variables and controls', page: 0,
        must: 'Change one thing, measure one thing, keep everything else the same.',
        blocks: [['b', '**Independent variable:** the one you change. **Dependent variable:** what you measure. **Constants:** everything you keep the same. **Control group:** a comparison with no change.',
          'Example: in a test of torque, the independent variable could be the distance from the hinge and the dependent variable the number of pennies needed.']] },
      { id: 'design', title: 'Designing a fair test', page: 0,
        must: 'A plan another team could follow and get the same result.',
        blocks: [['b', 'Write a hypothesis: "If I change X, then Y will happen, because ..."',
          'List materials and steps. Repeat each trial at least three times and average. Decide your units before you start.',
          'Keep safe: goggles on, stretch rubber bands away from faces.']] },
      { id: 'data', title: 'Collecting and graphing data', page: 0,
        must: 'A neat table, then a graph with labeled axes and units.',
        blocks: [['b', 'Table: one row per trial, columns for the independent variable, each trial and the average.',
          'Graph: the independent variable on the x-axis, the dependent variable on the y-axis, units on both, a title, an even scale.']] },
      { id: 'report', title: 'Writing the report', page: 0,
        must: 'Claim, evidence, reasoning, and honest sources of error.',
        blocks: [['b', 'Sections: question, hypothesis, variables, materials, procedure, data, analysis, conclusion.',
          'Conclusion: say whether the data support the hypothesis, cite numbers, explain why, name sources of error and how to improve.']] }
    ]
  },

  writeitdoit: {
    what: 'Study Guide',
    summary: 'One partner sees an object and writes directions. The other partner builds it using only the words, with no questions. Clear order, simple names and relative positions win.',
    sections: [
      { id: 'writer', title: 'If you are the writer', page: 0,
        must: 'Start with the big picture, then give steps in build order.',
        blocks: [['b', 'Name the overall shape first. Number every step. Say how many of each piece and what color.',
          'Give positions from a fixed point of view, such as "from the builder\'s side" and stick to it. Use "left of," "on top of," "touching."',
          'Use simple shape words and relative sizes ("twice as long as").']] },
      { id: 'builder', title: 'If you are the builder', page: 0,
        must: 'Read the whole description first, then build one step at a time.',
        blocks: [['b', 'Do not guess; follow the words exactly. Double-check counts and colors. Leave room to fix a mistake.']] },
      { id: 'practice', title: 'Practice with a partner', page: 0,
        must: 'Swap roles and timing often.',
        blocks: [['b', 'Build something with five to ten parts, describe it, have your partner build it, then compare. Fix what the words missed.']] }
    ]
  }
});
if (typeof module !== 'undefined') module.exports = window.GUIDES;

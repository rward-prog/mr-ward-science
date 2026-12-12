'use strict';
/* Builds the printable Word review packets (Version A and B) from the SAME question bank the site uses.
   Run:  node tools/make_packet.js <output folder>
   Student pages: Part I (multiple choice, true/false), Part II (multi-part, show your work), formula page.
   The answer key starts on its own page after that. Only "Name:" and "#" lines, never a school name. */
process.env.UNIT_DIR = process.env.UNIT_DIR || 'units/8-energy';
const fs = require('fs'), path = require('path'), vm = require('vm');
const D = require('docx');
const ctx = require('../tests/load.js')(['roster', 'core', 'unit', 'qapi', 'banks', 'content']);
const run = s => vm.runInContext(s, ctx);
const OUT = process.argv[2] || '.';

const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺', '−': '⁻' };
const SUB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉', i: 'ᵢ', f: 'f' };
function text(html) {
  return String(html).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<sup>([^<]*)<\/sup>/g, (m, t) => t.split('').map(c => SUP[c] || c).join(''))
    .replace(/<sub>([^<]*)<\/sub>/g, (m, t) => t.split('').map(c => SUB[c] || c).join('')).replace(/<\/p>\s*<p>/g, ' ').replace(/<[^>]+>/g, '').replace(/&times;/g, '×').replace(/&minus;/g, '−').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
}
const seedRng = n => run('setRng(mulberry32(' + n + '))');
function q(key, seed) { seedRng(seed); return run('makeQuestion("' + key + '")'); }
function scenario(sid, seed) { seedRng(seed); const spec = run('GUIDED["' + sid + '"]'); return { spec: spec, st: spec.scenario() }; }

const VERSIONS = {
  A: { seed: 1000, mc: ['QS-F01', 'QS-F02', 'QS-F03', 'QS-F04', 'QS-F08', 'ENG-F02', 'PWR-F04', 'EFF-F04'], tf: ['QT-F01', 'QT-F02', 'QT-F04'], part2: ['cst', 'div', 'lft'] },
  B: { seed: 2000, mc: ['ENG-F04', 'QS-F05', 'QS-F06', 'QS-F09', 'WRK-F06', 'ENG-F12', 'PWR-F08', 'MCH-F05'], tf: ['QT-F03', 'QT-F05', 'QT-F09'], part2: ['up', 'rmp', 'str'] }
};
const FONT = 'Arial', SZ = 22;
const run_ = (t, o) => new D.TextRun(Object.assign({ text: t, font: FONT, size: SZ }, o || {}));
const para = (children, o) => new D.Paragraph(Object.assign({ children: Array.isArray(children) ? children : [run_(children)], spacing: { before: 0, after: 0, line: 252 } }, o || {}));
const LET = ['A', 'B', 'C', 'D'];

function build(ver) {
  const V = VERSIONS[ver], kids = [], key = [];
  kids.push(para([run_('#', { bold: true }), run_('        Name: ______________________________      Date: ____________')], { spacing: { after: 120, line: 252 } }));
  kids.push(para([run_('Unit 3: Energy, Review Packet, Version ' + ver, { bold: true, size: 28 })], { spacing: { after: 160 } }));
  kids.push(para([run_('Part I', { bold: true, size: 24 })], { spacing: { after: 40 } }));
  kids.push(para('Questions 1 – 8: For each question write the letter of the choice that best answers it. (1 point each)', { spacing: { after: 140, line: 252 } }));
  const mcKey = [];
  V.mc.forEach((k, i) => {
    const Q = q(k, V.seed + i * 7), ci = Q.choices.findIndex(c => c.ok); mcKey.push(LET[ci] + '   ' + text(Q.choices[ci].html));
    kids.push(para([run_('____' + (i + 1) + '.  ' + text(Q.prompt))], { spacing: { before: i ? 100 : 0, after: 40 }, keepNext: true, indent: { left: 540, hanging: 540 } }));
    Q.choices.forEach((c, j) => kids.push(para([run_(LET[j] + '.  ' + text(c.html))], { indent: { left: 900, hanging: 360 }, keepNext: j < 3, spacing: { after: 10 } })));
  });
  kids.push(para('Questions 9 – 11: Write T if the statement is true or F if it is false. (1 point each)', { spacing: { before: 200, after: 120 }, keepNext: true }));
  const tfKey = [];
  V.tf.forEach((k, i) => {
    const Q = q(k, V.seed + 50 + i), st = /<b>([\s\S]*?)<\/b>/.exec(Q.prompt)[1], right = text(Q.choices.find(c => c.ok).html), tv = right.startsWith('True') ? 'T' : 'F';
    tfKey.push((9 + i) + '.  ' + tv + '   (' + right.replace(/^(True|False), because /, 'because ') + ')');
    kids.push(para([run_('_____' + (9 + i) + '.  ' + text(st))], { spacing: { after: 80 }, indent: { left: 630, hanging: 630 } }));
  });
  kids.push(para([run_('Part II', { bold: true, size: 24 })], { spacing: { before: 260, after: 40 }, keepNext: true }));
  kids.push(para('Questions 12 – 14: These questions require math. Show all your work and label your units for full credit.', { spacing: { after: 140 }, keepNext: true }));
  const p2Key = [];
  V.part2.forEach((sid, n) => {
    const { spec, st } = scenario(sid, V.seed + 300 + n * 17), num = 12 + n;
    kids.push(para([run_(num + '.  ' + text(spec.intro(st)))], { spacing: { before: n ? 200 : 0, after: 80 }, keepNext: true, indent: { left: 400, hanging: 400 } }));
    const lines = spec.model(st).map(text);
    p2Key.push({ num: num, title: spec.title, lines: lines });
    spec.parts.forEach((p, i) => {
      const Q = p.make(st);
      kids.push(para([run_(LET[i] + '.  ' + text(Q.prompt).replace(/^\(You do not.*?\)\s*/, '') + '  '), run_('(' + (p.pts || 3) + ' point' + ((p.pts || 3) > 1 ? 's' : '') + ')', { italics: true })], { spacing: { before: 60, after: (p.topic === 'cons' && /reason|statement|why/.test(p.label)) || /why/.test(p.label) ? 120 : 900 }, indent: { left: 800, hanging: 400 } }));
    });
  });
  /* formula page */
  kids.push(para([run_('Formulas', { bold: true, size: 28 })], { pageBreakBefore: true, spacing: { after: 100 } }));
  kids.push(para('All problems take place on Earth where g = 9.8 m/s².', { spacing: { after: 160 } }));
  const FORM = run('FORMULAS'), cw = [3000, 3500, 2860], bd = { style: D.BorderStyle.SINGLE, size: 4, color: '808080' }, borders = { top: bd, bottom: bd, left: bd, right: bd };
  const cell = (t, w, b) => new D.TableCell({ width: { size: w, type: D.WidthType.DXA }, borders: borders, margins: { top: 60, bottom: 60, left: 100, right: 100 }, children: [para([run_(t, { bold: !!b, size: 21 })])] });
  kids.push(new D.Table({ width: { size: 9360, type: D.WidthType.DXA }, columnWidths: cw, rows: FORM.map(f => new D.TableRow({ children: [cell(text(f[0]), cw[0]), cell(text(f[1]), cw[1], true), cell(text(f[2]), cw[2])] })) }));
  kids.push(para('Weight is a force, measured in newtons (N). Work, energy, and the joule (J) are connected: 1 J = 1 N·m.', { spacing: { before: 160, after: 0 } }));
  /* answer key (own pages) */
  kids.push(para([run_('Answer Key, Version ' + ver, { bold: true, size: 28 })], { pageBreakBefore: true, spacing: { after: 120 } }));
  kids.push(para([run_('Part I', { bold: true, size: 24 })], { spacing: { after: 60 } }));
  mcKey.forEach((t, i) => kids.push(para((i + 1) + '.  ' + t, { spacing: { after: 20 } })));
  tfKey.forEach(t => kids.push(para(t, { spacing: { after: 20 }, indent: { left: 360, hanging: 360 } })));
  kids.push(para([run_('Part II', { bold: true, size: 24 })], { spacing: { before: 160, after: 60 } }));
  p2Key.forEach((s, ni) => {
    kids.push(para([run_(s.num + '.  ' + s.title, { bold: true })], { spacing: { before: 100, after: 30 }, keepNext: true }));
    s.lines.forEach((l, li) => kids.push(para(l, { spacing: { after: li === s.lines.length - 1 && ni === p2Key.length - 1 ? 0 : 30 }, indent: { left: 360 } })));
  });
  return new D.Document({ styles: { default: { document: { run: { font: FONT, size: SZ } } } },
    sections: [{ properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1260, bottom: 1080, left: 1260 } } }, children: kids }] });
}
fs.mkdirSync(OUT, { recursive: true });
(async () => { for (const ver of ['A', 'B']) { const buf = await D.Packer.toBuffer(build(ver)); fs.writeFileSync(path.join(OUT, 'Unit3_Energy_Review_Packet_' + ver + '.docx'), buf); console.log('wrote packet ' + ver); } })();

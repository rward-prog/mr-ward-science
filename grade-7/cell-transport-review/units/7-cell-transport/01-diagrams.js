'use strict';
/* ======================= DIAGRAMS (drawn by code: no image files) ======================= */
function svgOpen(w, h, label, maxw) { return '<svg class="mem" viewBox="0 0 ' + w + ' ' + h + '"' + (maxw ? ' style="max-width:' + maxw + 'px"' : '') + ' role="img" aria-label="' + label + '"><title>' + label + '</title>'; }
/* n dots scattered (without overlapping) inside a box */
function dots(n, x, y, w, h) {
  if (n <= 0) return '';
  const cols = Math.max(2, Math.ceil(Math.sqrt(n * w / h))), rows = Math.max(1, Math.ceil(n / cols));
  const cells = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push([r, c]);
  const cw = w / cols, ch = h / rows; let s = '';
  shuffle(cells).slice(0, n).forEach(rc => {
    s += '<circle class="sol" cx="' + (x + (rc[1] + 0.3 + 0.4 * rand()) * cw).toFixed(1) + '" cy="' + (y + (rc[0] + 0.3 + 0.4 * rand()) * ch).toFixed(1) + '" r="6"/>';
  });
  return s;
}
function labelBox(x, y, txt) { return '<g class="lbl"><rect x="' + x + '" y="' + y + '" width="28" height="28" rx="6"/><text x="' + (x + 14) + '" y="' + (y + 20) + '" text-anchor="middle">' + txt + '</text></g>'; }
function arrowDown(x, y1, y2) { return '<line class="arrow" x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + (y2 - 8) + '"/><polygon class="arrowhead" points="' + x + ',' + y2 + ' ' + (x - 7) + ',' + (y2 - 13) + ' ' + (x + 7) + ',' + (y2 - 13) + '"/>'; }
function tailD(x, y0, dir, len) { return 'M' + x + ' ' + y0 + ' q-4 ' + (dir * len / 2) + ' 0 ' + (dir * len) + ' t0 ' + (dir * len); }

/* Phospholipid(s). kind: 'bilayer' or 'one'. headTag / tailTag are the letters printed on the two labels. */
function lipidSVG(kind, headTag, tailTag) {
  if (kind === 'one') {
    let s = svgOpen(320, 220, 'Diagram of one phospholipid with two labeled parts, ' + headTag + ' and ' + tailTag + '.', 330);
    s += '<circle class="head" cx="160" cy="52" r="26"/><path class="tail" d="' + tailD(148, 78, 1, 36) + '"/><path class="tail" d="' + tailD(172, 78, 1, 36) + '"/>';
    s += '<line class="ptr" x1="44" y1="52" x2="132" y2="52"/>' + labelBox(14, 38, headTag);
    s += '<line class="ptr" x1="276" y1="150" x2="180" y2="150"/>' + labelBox(278, 136, tailTag);
    return s + '</svg>';
  }
  let s = svgOpen(540, 240, 'Diagram of a phospholipid bilayer with two labeled parts, ' + headTag + ' and ' + tailTag + '.');
  s += '<rect class="water" x="0" y="0" width="540" height="54"/><rect class="water" x="0" y="186" width="540" height="54"/>';
  s += '<text class="sm" x="500" y="22" text-anchor="end">water</text><text class="sm" x="500" y="222" text-anchor="end">water</text>';
  for (let i = 0; i < 18; i++) {
    const x = 74 + i * 22;
    s += '<path class="tail" d="' + tailD(x - 4, 84, 1, 17) + '"/><path class="tail" d="' + tailD(x + 4, 84, 1, 17) + '"/>';
    s += '<path class="tail" d="' + tailD(x - 4, 156, -1, 17) + '"/><path class="tail" d="' + tailD(x + 4, 156, -1, 17) + '"/>';
    s += '<circle class="head" cx="' + x + '" cy="72" r="10"/><circle class="head" cx="' + x + '" cy="168" r="10"/>';
  }
  s += '<line class="ptr" x1="40" y1="72" x2="62" y2="72"/>' + labelBox(8, 58, headTag);
  s += '<line class="ptr" x1="500" y1="120" x2="400" y2="120"/>' + labelBox(502, 106, tailTag);
  return s + '</svg>';
}

/* A cell sitting in a solution, with the % solutes written on both sides (like the test's cell pictures). */
function cellSolSVG(inPct, outPct) {
  const nIn = Math.max(1, Math.round(inPct / 5)), nOut = Math.round(outPct / 5);
  let s = svgOpen(540, 310, 'A cell in a solution. Inside the cell: ' + inPct + ' percent solutes. ' + (outPct === 0 ? 'Outside: distilled water.' : 'Outside: ' + outPct + ' percent solutes.'));
  s += '<rect class="water" x="0" y="0" width="540" height="310" rx="10"/>';
  s += '<text x="270" y="34" text-anchor="middle" style="font-size:20px">' + (outPct === 0 ? 'Solution: distilled water' : 'Solution: ' + outPct + '% solutes') + '</text>';
  s += '<ellipse class="cellmem" cx="270" cy="175" rx="150" ry="100"/>';
  s += '<text x="270" y="170" text-anchor="middle" style="font-size:18px">Inside cell:</text><text x="270" y="196" text-anchor="middle" style="font-size:20px">' + inPct + '% solutes</text>';
  s += dots(Math.ceil(nIn / 2), 190, 100, 160, 44) + dots(Math.floor(nIn / 2), 190, 212, 160, 44);
  s += dots(Math.ceil(nOut / 2), 14, 60, 96, 230) + dots(Math.floor(nOut / 2), 430, 60, 96, 230);
  return s + '</svg>';
}

/* Two sides of a membrane (or an open box) with solute dots. Sides are labeled with letters. */
function sidesSVG(nA, nB, tagA, tagB, withMembrane, cap) {
  let s = svgOpen(540, 260, (withMembrane ? 'A container split by a membrane that solutes cannot cross. ' : 'An open box with no barrier. ') + 'Side ' + tagA + ' has ' + nA + ' solute particles and side ' + tagB + ' has ' + nB + '.');
  s += '<rect class="water" x="20" y="44" width="500" height="190" rx="8"/>';
  s += dots(nA, 30, 54, 220, 170) + dots(nB, 290, 54, 220, 170);
  if (withMembrane) s += '<line class="mline" x1="270" y1="44" x2="270" y2="234"/>';
  s += labelBox(120, 8, tagA) + labelBox(380, 8, tagB);
  if (cap) s += '<text class="sm" x="270" y="252" text-anchor="middle">' + cap + '</text>';
  return s + '</svg>';
}

/* Four lanes (A to D). Each lane is one way (or no way) across the membrane. types: array of 'diff', 'fac', 'act', 'blk'. */
const MECH = {
  diff: 'particles passing straight through the phospholipid bilayer with the gradient and no energy (simple diffusion)',
  fac: 'particles moving with the gradient through a protein channel with no energy (facilitated diffusion)',
  act: 'particles pushed from low concentration to high concentration by a protein pump that uses ATP (active transport)',
  blk: 'particles that are blocked and never cross the membrane'
};
function lanesSVG(types) {
  const L = ['A', 'B', 'C', 'D'];
  let s = svgOpen(560, 310, 'Four lanes, A to D, each showing particles at a cell membrane. Outside the cell is on top and inside the cell is on the bottom.', 700);
  types.forEach((ty, i) => {
    const x0 = 10 + i * 136, w = 128, cx = x0 + w / 2;
    s += '<rect class="water" x="' + x0 + '" y="44" width="' + w + '" height="76"/><rect class="inside" x="' + x0 + '" y="162" width="' + w + '" height="120"/>';
    const gap0 = (ty === 'fac' || ty === 'act') ? x0 + 36 : -1, gap1 = (ty === 'fac' || ty === 'act') ? x0 + 92 : -1;
    for (let j = 0; j < 8; j++) {
      const x = x0 + 9 + j * 15.5;
      if (x > gap0 && x < gap1) continue;
      s += '<path class="tail" d="' + tailD(x, 130, 1, 8) + '" style="stroke-width:2"/><circle class="head" cx="' + x + '" cy="124" r="7"/><circle class="head" cx="' + x + '" cy="158" r="7"/>';
    }
    s += '<text class="sm" x="' + (x0 + 4) + '" y="58">outside</text><text class="sm" x="' + (x0 + 4) + '" y="276">inside</text>';
    if (ty === 'fac') s += '<rect class="prot" x="' + (x0 + 34) + '" y="112" width="26" height="58" rx="8"/><rect class="prot" x="' + (x0 + 68) + '" y="112" width="26" height="58" rx="8"/>';
    if (ty === 'act') s += '<ellipse class="prot" cx="' + cx + '" cy="141" rx="34" ry="32"/><rect class="atp" x="' + (x0 + 84) + '" y="176" width="42" height="24" rx="8"/><text x="' + (x0 + 105) + '" y="193" text-anchor="middle" style="font-size:13px">ATP</text>';
    const top = { diff: 6, fac: 6, act: 2, blk: 6 }[ty], bot = { diff: 1, fac: 1, act: 7, blk: 0 }[ty];
    s += dots(top, x0 + 4, 64, w - 8, 44) + (ty === 'act' ? dots(bot, x0 + 4, 206, w - 8, 60) : dots(bot, x0 + 4, 176, w - 8, 90));
    if (ty === 'blk') s += '<line class="blocked" x1="' + (cx - 12) + '" y1="132" x2="' + (cx + 12) + '" y2="152"/><line class="blocked" x1="' + (cx + 12) + '" y1="132" x2="' + (cx - 12) + '" y2="152"/>';
    else s += arrowDown(cx, 74, 262);
    s += labelBox(cx - 14, 8, L[i]);
  });
  return s + '</svg>';
}

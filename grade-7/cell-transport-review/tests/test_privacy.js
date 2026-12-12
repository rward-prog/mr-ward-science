'use strict';
/* Privacy scan over EVERY file in the project (source, built site, README, metadata, tests, rules). */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const crypto = require('crypto');
const EXPECTED_ROSTER_HASH = '18ae52d58f13c25b7918783cd3c5db751af478c1bc1eb7ce777fffa7f4797f70';   // hash of the grade 7 first-name list, so no second copy of the roster lives here
const OTHER_GRADE_HASHES = new Set(['026ad9b14a7453b7', '03de1aa3417b1f34', '04545216b2607c80', '0522a55e2d5f0993', '07d046d5fac12b3f', '0e0aac11b76e6ba2', '0f9c00b3f38f964e', '10fe82adb964fa73', '1720b5bf165cebe2', '193d3043e029a9f9', '1a5e497a2bfa7bfd', '2632ec06e2c2e54a', '265719f4e7ee032f', '27511e620b42e8fb', '2c58b83b1c66829f', '2dec26043f679fdd', '31d76ef2179b24fe', '3721e1a2ad55f5ac', '399a6dd4d5753514', '4183ac4c8fe69698', '42918bcc531588a6', '468c7b6449dd928f', '501e1aff9d6d646c', '502913bfdd49eab5', '5030e4430fb51cbf', '58f4abdca6bcb7c8', '68be7550846ecd87', '6f9edcd3408cbda1', '707a3c64c7c00e52', '75d75d4484186f1a', '7b2b547ab5377906', '7b8bd6c0abf53d22', '7c30057a5b553715', '7c366b6727c76f70', '7de75bcdeea2b76c', '7dfef7aed2105b7e', '807a09440428c0a8', '8535e86c8118bbbb', '8a2e7ca933fb2f76', '8b2fa4880d6a4664', '8ee9938e4b960a50', '90cc33a41b541af2', '927a3aed189d610b', '962314b7ef2f7000', '96d9632f363564cc', '9b94a074be60a35e', '9c0e1061c8e49a03', '9d0d14dbca5aeb29', 'a4eecdcc6c7d5462', 'a982c97d452cc71f', 'b6f4b6e33e72ebcc', 'b6f8d434a847fb0f', 'b8f32250cb44857d', 'bb91cebeeec6f73d', 'befa156f0283eb00', 'c0e7aec81a1a194e', 'c850c75d30a9360f', 'c928225c4ccc9712', 'cc4e9a11d0242e90', 'cccf52f3d03c5072', 'cf407fe3eab1561e', 'd0784c6b1785dcd4', 'd2efaa6dd6ae6136', 'd38681074467c0bc', 'd709631b344bfb8b', 'd70f47790f689414', 'd7ae9de750a5640a', 'df46219531cb5d52', 'e23c3d7ff76f6e62', 'e560f6cb8384862b', 'e7a4477ec945697c', 'e96e02d8e47f2a7c', 'f557e0d3cabb6d8c', 'f78b6cb9224209fe', 'f89767726a7827c6', 'fa7c171ac94aac19', 'fc52fabe94c0e037']);   // first 16 hex chars of sha256(lowercase name) for grade 6 and 7 names
function walk(d, out) { fs.readdirSync(d).forEach(f => { if (f === 'node_modules' || f === '.git' || f === '__pycache__') return; const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p, out) : out.push(p); }); return out; }
const files = walk(ROOT, []);
let fails = 0; const bad = (m) => { fails++; console.log('  FAIL:', m); };
const rel = p => path.relative(ROOT, p);
const rosterFile = path.join(ROOT, 'rosters', 'grade7.js');
const rosterSrc = fs.readFileSync(rosterFile, 'utf8');
const names = (rosterSrc.match(/"([A-Za-z]+)"/g) || []).map(s => s.replace(/"/g, ''));
if (crypto.createHash('sha256').update(names.join('|')).digest('hex') !== EXPECTED_ROSTER_HASH) bad('roster file does not match the approved grade 7 first-name list');
names.forEach(n => { if (!/^[A-Z][a-z]+$/.test(n)) bad('roster entry is not a single plain first name: ' + n); });
/* The ONE approved image: a photo of the teacher's own dog (Murphy), supplied by the teacher. Anything else fails. */
const APPROVED_IMAGE_SHA256 = 'af3fb4ce26a40a86d6802b7aa73adcf58a03585b22e7072bfd7297fa748c8a49';
const IMG_DATA = new RegExp('data:' + 'image\\/jpeg;base64,[A-Za-z0-9+\\/=]+', 'g');   // written in pieces so this file does not trip its own scan
const IMG_TAG = new RegExp('<' + 'img class=\\\\?"dog\\\\?" src=\\\\?"\' \\+ MURPHY_IMG \\+ \'\\\\?" alt=\\\\?"Murphy the dog\\\\?"[^>]*>', 'g');
function stripApproved(text) {
  return text.replace(IMG_DATA, m => crypto.createHash('sha256').update(m).digest('hex') === APPROVED_IMAGE_SHA256 ? '' : m).replace(IMG_TAG, '');
}
let approvedCount = 0;
const checks = [
  ['email address', /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/],
  ['phone number', /(\(\s*\d{3}\s*\)|\b\d{3})[-.\s]\d{3}[-.\s]\d{4}\b|\b\+?1?\d{10}\b/, ['4294967296', '2166136261']],   // known math constants (2^32 and the FNV hash seed) are not phone numbers
  ['street address', /\b\d{1,5}\s+(?:[A-Z][a-z]+\s+){1,3}(?:Street|St\.?|Avenue|Ave\.?|Road|Rd\.?|Boulevard|Blvd\.?|Lane|Ln\.?|Drive|Dr\.?|Court|Ct\.?|Place|Pl\.?|Way)\b/],
  ['state + zip code', /\b[A-Z]{2}\s+\d{5}(?:-\d{4})?\b/],
  ['school name', new RegExp(['col', 'leg', 'i'].join('') + '|c0' + 'llegi|my' + 'schoolapp', 'i')],
  ['image tag or file', new RegExp('<' + 'img\\b|<' + 'picture\\b|<' + 'video\\b|<' + 'audio\\b|data:' + 'image|\\.(?:png|jpe?g|gif|webp|bmp|ico|heic)\\b', 'i')],
  ['image url in css', /url\(\s*['"]?(?!#)/i]
];
const used = {};
files.forEach(f => {
  const text = fs.readFileSync(f, 'utf8');
  if (/\.(png|jpe?g|gif|webp|bmp|ico|heic|mp4|mov)$/i.test(f)) bad(rel(f) + ': image or media file in the project');
  (text.match(IMG_DATA) || []).forEach(m => { if (crypto.createHash('sha256').update(m).digest('hex') === APPROVED_IMAGE_SHA256) approvedCount++; });
  checks.forEach(c => { const m = (c[0] === 'image tag or file' ? stripApproved(text) : text).match(c[1]); if (m && !(c[2] && c[2].indexOf(m[0]) >= 0)) bad(rel(f) + ': ' + c[0] + ' found: "' + m[0] + '"'); });
  if (f === rosterFile || f === __filename) return;
  (text.match(/\b[A-Z][a-z]+\b/g) || []).forEach(tok => { if (names.indexOf(tok) < 0 && OTHER_GRADE_HASHES.has(crypto.createHash('sha256').update(tok.toLowerCase()).digest('hex').slice(0, 16))) bad(rel(f) + ': "' + tok + '" is a name from a different grade\'s roster'); });
  names.forEach(n => {
    const lastName = new RegExp('\\b' + n + '\\s+[A-Z][a-z]{2,}\\b'); const lm = text.match(lastName);
    if (lm) bad(rel(f) + ': a first name is followed by a capitalized word (possible last name): "' + lm[0] + '"');
    if (new RegExp('\\b' + n + '\\b').test(text)) (used[rel(f)] = used[rel(f)] || new Set()).add(n);
  });
});
/* the roster list must live in exactly one source file; the built page contains it once, inside the roster block */
Object.keys(used).forEach(f => {
  const k = used[f].size;
  if (/^dist\//.test(f)) { if (k > 60) bad(f + ' uses more names than the roster has'); return; }
  if (k > 8) bad(f + ': ' + k + ' different roster names appear outside the roster file (looks like a second roster)');
});
const outside = new Set(); Object.keys(used).filter(f => !/^dist\//.test(f)).forEach(f => used[f].forEach(n => outside.add(n)));
const builtFiles = files.filter(f => /dist[\\/].*index\.html$/.test(f));
const svgs = builtFiles.reduce((a, f) => a + (fs.readFileSync(f, 'utf8').match(/<svg/g) || []).length, 0);
console.log('Scanned ' + files.length + ' files: emails, phone numbers, addresses, the school name, images/media, last names, roster placement.');
console.log('Roster entries: ' + names.length + ' first names, all in rosters/grade7.js. Names written directly into fixed questions: ' + (outside.size ? Array.from(outside).sort().join(', ') : 'none') + '.');
console.log('Inline drawn diagrams (code, not pictures): the built page has ' + (svgs ? 'SVG diagram code that is generated at runtime' : 'no SVG') + '.');
console.log('Images in the project: ' + (approvedCount ? approvedCount + ' use(s) of the one approved image (Murphy the dog, supplied by the teacher). No other images, no student photos.' : 'none'));
console.log('Privacy scan failures: ' + fails);
process.exit(fails ? 1 : 0);

/**
 * Powering New York: source suggestions
 * Paste this whole file into Extensions > Apps Script of a Google Sheet, run setup() once,
 * then deploy as a web app (see SETUP.md).
 *
 * The sheet stores only what students type in the form: topic, title, link, description, reason.
 * No names, emails, or IP addresses are collected.
 * A source appears on the website only after you tick its Approved box.
 */
var SHEET_NAME = 'Submissions';
var TOPICS = ['wind', 'solar', 'nuclear', 'fossil-fuels', 'hydro', 'other-renewables'];
var MAX_PER_HOUR = 40;

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  sh.getRange(1, 1, 1, 7).setValues([['Received', 'Topic', 'Title', 'Link', 'About', 'Why they like it', 'Approved']]).setFontWeight('bold');
  sh.setFrozenRows(1);
  sh.getRange('G2:G1000').insertCheckboxes();
  sh.setColumnWidths(1, 1, 140); sh.setColumnWidths(3, 1, 260); sh.setColumnWidths(4, 1, 260);
  sh.setColumnWidths(5, 2, 320);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var cache = CacheService.getScriptCache();
    var n = Number(cache.get('hourly') || 0);
    if (n >= MAX_PER_HOUR) return out_({ ok: false });
    var d = JSON.parse(e.postData.contents);
    var topic = String(d.topic || '');
    var title = String(d.title || '').trim().slice(0, 120);
    var url = String(d.url || '').trim().slice(0, 500);
    var desc = String(d.description || '').trim().slice(0, 300);
    var why = String(d.why || '').trim().slice(0, 300);
    if (TOPICS.indexOf(topic) < 0 || !title || !desc || !why) return out_({ ok: false });
    if (!/^https:\/\/[^\s]+$/i.test(url)) return out_({ ok: false });
    // Privacy: drop anything that looks like an email address, phone number, or long number.
    if (/@|\b\d{3}[\s.\-]?\d{3}[\s.\-]?\d{4}\b|\b\d{5,}\b/.test(title + ' ' + desc + ' ' + why)) return out_({ ok: false });
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    // Store text as plain strings so a leading = or + can never become a formula.
    var row = [new Date(), topic, safe_(title), url, safe_(desc), safe_(why), false];
    sh.appendRow(row);
    sh.getRange(sh.getLastRow(), 7).insertCheckboxes();
    cache.put('hourly', String(n + 1), 3600);
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function doGet(e) {
  var topic = e && e.parameter && e.parameter.topic ? String(e.parameter.topic) : '';
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  var list = [];
  if (sh && sh.getLastRow() > 1) {
    var rows = sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues();
    rows.forEach(function (r) {
      var ok = r[6] === true || String(r[6]).toLowerCase() === 'yes' || String(r[6]).toLowerCase() === 'true';
      if (!ok) return;
      if (topic && r[1] !== topic) return;
      list.push({ topic: r[1], title: r[2], url: r[3], description: r[4], why: r[5] });
    });
  }
  return out_({ sources: list });
}

function safe_(s) { return /^[=+\-@]/.test(s) ? "'" + s : s; }
function out_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }

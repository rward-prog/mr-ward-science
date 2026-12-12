#!/usr/bin/env python3
"""Live-counter check with a pretend Firebase (no real network): what the site sends and how it reads the class data back."""
import os, sys, json, re
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = 'file://' + os.path.join(ROOT, 'dist', '7', 'cell-transport', 'index.html')
fails = []
def check(c, m):
    print(('  ok   ' if c else '  FAIL ') + m)
    if not c: fails.append(m)
store, sent = {}, []
CORS = {'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET,PATCH,OPTIONS', 'access-control-allow-headers': '*'}
def handler(route, request):
    u = request.url; m = re.match(r'https://[^/]+/(.*)\.json', u)
    if request.method == 'OPTIONS': return route.fulfill(status=204, headers=CORS)
    path = m.group(1) if m else ''
    if request.method == 'PATCH':
        sent.append((path, request.post_data))
        body = json.loads(request.post_data); e = store.setdefault(path, {'attempts': 0, 'misses': 0})
        if 'attempts' in body: e['attempts'] += 1
        if 'misses' in body: e['misses'] += 1
        return route.fulfill(status=200, headers=CORS, content_type='application/json', body='{}')
    unit = path.split('/')[-1] if path else ''
    out = {k.split('/')[-1]: v for k, v in store.items() if k.startswith(path + '/')}
    return route.fulfill(status=200, headers=CORS, content_type='application/json', body=json.dumps(out or None))
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1100, 'height': 900}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.route(re.compile(r'https://review-counters-default-rtdb\.firebaseio\.com/.*'), handler)
    pg.goto(URL)
    check(pg.evaluate('LIVE') is True and pg.evaluate('FIREBASE_URL') == 'https://review-counters-default-rtdb.firebaseio.com', 'site is in live mode with the right database address')
    pg.click('[data-id="unit"]'); pg.click('[data-act="start-practice"]')
    keys = []
    for i in range(4):
        keys.append(pg.evaluate('SESSION.q.key'))
        right = i != 1
        idx = pg.evaluate('SESSION.q.choices.findIndex(c => c.ok === %s)' % ('true' if right else 'false'))
        pg.click('.ch >> nth=%d' % idx); pg.click('[data-act="check"]'); pg.wait_for_selector('.fb'); pg.click('[data-act="next"]')
    pg.wait_for_timeout(500)
    check(len(sent) == 4, 'one write per unaided answer (%d sent)' % len(sent))
    check(all(s[0].startswith('review/7/cell-transport/') for s in sent), 'writes go to /review/7/cell-transport/{itemId}: ' + sent[0][0])
    check(all(set(json.loads(s[1]).keys()) <= {'attempts', 'misses'} for s in sent), 'only attempts and misses are ever sent')
    check(all(json.loads(s[1])['attempts'] == {'.sv': {'increment': 1}} for s in sent), 'every attempt is a +1 server increment')
    check(sum(1 for s in sent if 'misses' in json.loads(s[1])) == 1, 'exactly one miss was sent (the wrong answer)')
    blob = ' '.join(s[0] + s[1] for s in sent).lower()
    check(not re.search(r'student|name|email|device|user', blob), 'nothing that identifies a student is sent')
    # hinted answer is not sent
    pg.click('[data-act="hint"]'); n0 = len(sent)
    idx = pg.evaluate('SESSION.q.choices.findIndex(c => c.ok)'); pg.click('.ch >> nth=%d' % idx); pg.click('[data-act="check"]'); pg.wait_for_selector('.fb'); pg.wait_for_timeout(300)
    check(len(sent) == n0, 'a hinted answer is not sent')
    pg.click('nav >> text=Class insights'); pg.wait_for_selector('table')
    txt = pg.inner_text('main')
    check('Live class data' in txt and 'Test mode' not in txt, 'Insights shows the live banner')
    tries = pg.evaluate('Object.values(CLASS).reduce((a, v) => a + v[0], 0)')
    check(tries == 4, 'Insights read back the 4 counted answers from the database (%d)' % tries)
    # database offline: the site must keep working
    pg.unroute(re.compile(r'https://review-counters-default-rtdb\.firebaseio\.com/.*'))
    pg.route(re.compile(r'https://review-counters-default-rtdb\.firebaseio\.com/.*'), lambda r, q: r.abort())
    pg.click('nav >> text=Home'); pg.click('[data-id="unit"]'); pg.click('[data-act="start-practice"]')
    idx = pg.evaluate('SESSION.q.choices.findIndex(c => c.ok)'); pg.click('.ch >> nth=%d' % idx); pg.click('[data-act="check"]'); pg.wait_for_selector('.fb')
    check(True, 'practice keeps working when the database cannot be reached')
    pg.click('nav >> text=Class insights'); pg.wait_for_selector('table')
    check('Could not reach the class data' in pg.inner_text('main'), 'Insights says it could not reach the class data (no crash)')
    check(not errs, 'no JavaScript errors' + ('' if not errs else ': ' + '; '.join(errs[:3])))
    b.close()
print('\nLive-counter check: %d failure(s)' % len(fails)); sys.exit(1 if fails else 0)

# Unit review site (one engine, many units)

The engine is written once. A **unit** is a folder of data files under `units/`. This copy holds Grade 7, "The Cell Membrane and Tonicity" (`units/7-cell-transport/`), built to `dist/7/cell-transport/index.html`.

## What students get
- **What are you studying for?** A study set, topics they pick, the whole unit (pre-check first), a **mock test**, **Challenge**, or **Super Advanced**.
- Pre-check, study plan, adaptive practice, and a post-check with a growth view.
- 3 hints, "Show me how," skip, confidence ratings, and a "why that's not it" note on every wrong choice.
- A **Key terms** button on every question (not in the mock test) and a Key terms page.
- Study notes, test tips, ungraded written-response practice, and a public Class Insights page.
- A save-and-restore code so progress moves between computers. No accounts.

## Folder map
```
engine/            written once, shared by every unit
  01-core.js         random helpers, number formatting
  02-qapi.js         F(...) fixed question, T(...) skill with fresh numbers, makeQuestion()
  40-engine.js       student state, class counters, difficulty score, question picker, mock builder
  50-codes.js        versioned save-and-restore code
  90-ui.js           every screen
  style.css, template.html
rosters/grade7.js  the ONLY place names live (first names, one grade per file)
units/7-cell-transport/
  00-unit.js         title, topics, study sets, mock blueprint, Key terms
  01-diagrams.js     the on-screen diagrams (drawn by code, no image files)
  1x-bank-*.js       the questions
  20-content.js      study notes, test tips, written-response practice
  registry.lock.json permanent list of every question/skill ID (append-only)
tests/             automated checks
dist/7/cell-transport/  the built one-file site (this is what gets deployed)
firebase.rules.json  security rules for the anonymous class counters
```

## Question counts
126 graded IDs (105 fixed items and 21 skills that make fresh numbers or diagrams each time), 10 Challenge, 15 Super Advanced. Challenge and Super Advanced are tracked separately and never count toward test readiness or unit difficulty.

## Rules that keep things safe
1. **IDs are permanent.** Never rename, renumber, or reuse a question ID. `build.py` refuses to build if an ID in `registry.lock.json` disappears. New IDs are appended.
2. **Save codes are versioned.** Never change how an already-issued code is read. If the layout must change, add version 2 beside version 1 in `engine/50-codes.js`. The code holds up to 255 IDs (this unit uses 151).
3. **Every graded question** has exactly 4 choices and an explanation on every wrong choice.
4. **Privacy.** First names only. No last names, emails, phone numbers, addresses, or images of students. The only image allowed is the one photo of Murphy the dog (`engine/05-murphy.js`). Run `node tests/test_privacy.js` before every release.
5. The class counters store only `attempts` and `misses` per question or skill. No student identifier is ever stored or sent.
6. The mock test's last result stays on the student's device and is not part of the save code.

## Build and test
```
python3 build.py units/7-cell-transport
node tests/test_bank.js        # every question: 4 choices, one key, answers recomputed independently
node tests/test_codes.js       # save-code round trips, typos, wrong unit
node tests/test_privacy.js     # privacy scan of every file
ORIGINALS=/path/to/your/originals node tests/test_duplicates.js   # compare with your own tests (keep those OFF this repo)
python3 tests/e2e.py           # browser click-through (needs Playwright). Expects TEST mode: build with FIREBASE_URL = '' first
python3 tests/test_live.py     # live-counter check against a pretend database (build WITH the FIREBASE_URL set)
```

## Connecting the class counters
Done for this unit: `FIREBASE_URL` is set to the `review-counters` database. The steps below are for a new database.
1. In `engine/40-engine.js`, set `FIREBASE_URL` to the Realtime Database URL (or edit `const FIREBASE_URL = '';` directly in the built `index.html`).
2. Merge the `review` section of `firebase.rules.json` into the existing database rules (do not overwrite rules for other projects) and test them in the Rules Playground. Grade 7 is already allowed.
3. Rebuild and deploy. Until then the site runs in test mode: Insights counts this device only.

## Deploying (Vercel)
Framework Preset "Other", no build command, Output Directory `dist`. The page is then at `/7/cell-transport`. GitHub's web upload drops nested folders, so use GitHub Desktop to push the repo.

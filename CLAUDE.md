# CLAUDE.md — mr-ward-science

Instructions for any Claude working in this repo. Read this before changing structure.

## What this repo is

All of Mr. Ward's classroom science sites, consolidated from 49 separate GitHub
repos in December 2026. Rob is a middle school science teacher. These are small,
self-contained sites he builds for lessons, reviews, and daily activities, used by
real students during class.

He wants execution, not tutorials. Keep changes small and verifiable.

## Structure

```
grade-6/<activity>/     grade-7/<activity>/     grade-8/<activity>/
sci-oly/<activity>/     all-grades/<activity>/  unfiled/<activity>/
hub/                    the index page students land on
tools/sync-hub.py       regenerates the hub's data block from projects.json
projects.json           SOURCE OF TRUTH for the index and the hub
PROJECTS.md             generated human-readable index
```

Each activity folder is a standalone site. Most are a single `index.html` with
inline CSS and JS. Three are real builds with their own `package.json`:
`all-grades/yearquest`, `all-grades/flagrank` (Next.js), `all-grades/rainbow-radar`.

There is **no root `package.json`** and no monorepo tooling, on purpose. Do not add
workspaces, Turborepo, or a shared build. Independence is the feature — a teacher
editing one lesson at 7am must not be able to break the other 45.

## Hard rules

1. **Never rename or move an activity folder.** The folder path is registered as the
   Root Directory of that activity's Vercel project. Moving it breaks deploys
   silently — the build keeps succeeding against the old path and the site goes
   stale or 404s. If a folder genuinely must move, update the Vercel project's Root
   Directory in the same change and say so explicitly.

2. **Grade and unit are labels in `projects.json`, not folder paths.** Misfiled
   activity? Edit `projects.json`, run `python3 tools/sync-hub.py`. Never move a
   folder just to re-file it.

3. **Never edit `hub/index.html`'s `const HUB = [...]` block by hand.** It is
   generated. Edit `projects.json` and run `python3 tools/sync-hub.py`.

4. **Personal account is out of scope.** Anything under `robmward@gmail.com`
   (personal GitHub `robmward`, personal Vercel) is off limits — do not read it,
   deploy to it, or make this repo depend on it. School only: GitHub `rward-prog`,
   school Vercel account.

5. **Don't delete the old repos.** The 49 originals in `rward-prog` are archived
   read-only as a safety net. They are the rollback path.

## Adding a new activity

1. Create `grade-N/<slug>/index.html`.
2. Add an entry to `projects.json` (copy the shape of an existing one).
3. Run `python3 tools/sync-hub.py` so it appears on the hub.
4. Create a Vercel project on the **school** account with Root Directory
   `grade-N/<slug>`, framework "Other" for a plain HTML site.
5. Put the resulting URL in the entry's `url` field, re-run sync-hub.

## Things that are already broken (don't be confused by them)

- `distance-game-nine` and `test1-review` are live, linked from the hub, and have
  **no source repo anywhere**. They are in `projects.json` with `"sourceless": true`
  and `"path": null`. Do not try to edit them; the source must be recovered from the
  Vercel deployment first.
- Five activities have source here but their only deployment is on the personal
  account, so they have `"url": null` and `"needsSchoolVercelProject": true`. They
  need a fresh school Vercel project before they can be linked from the hub.
- Some live URLs carry a random suffix (`the-energy-lab-rho`, `calculator-practice-iota`,
  `french-quiz-orcin`, `yearquest-beryl`, `flagrank-mauve`, `8th-grade-unit-2review-sitefull`,
  `rward-prog-neonsense`, `rward-prog-murphys-uphill-climb*`) because the clean name was
  already taken. These are **correct and in use by students** — do not "fix" them.
- `grade-8/energy-work-lab` came from the repo `work-assignment` but deploys to
  `rward-prog-murphys-uphill-climb-nzp`. That mismatch is real and intentional now.
- `hub/spectrum-sort/` is an activity served as a subpath of the hub, not its own
  Vercel project.

## Verifying a change

For a static activity, open the file and check the HTML directly; there is no build.
For the three real builds, `cd` into the folder and `npm install && npm run build`.
Never claim a deploy worked without checking the live URL.

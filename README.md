# mr-ward-science

Every classroom site for Mr. Ward's science classes, in one repo.

- **[PROJECTS.md](PROJECTS.md)** — the full index: every activity, its grade, unit, folder, and live URL.
- **[projects.json](projects.json)** — the machine-readable source of truth behind the index and the hub page.
- **[CLAUDE.md](CLAUDE.md)** — how this repo works. Read before changing structure.
- **[SCHOOL.md](SCHOOL.md)** — the short version to paste into browser Claude at school.

## Layout

```
grade-6/   grade-7/   grade-8/   sci-oly/   all-grades/   unfiled/   hub/
```

One folder per activity. Each folder is a complete, standalone site — its own
`index.html`, or its own `package.json` for the three that are real builds
(`all-grades/yearquest`, `all-grades/flagrank`, `all-grades/rainbow-radar`).
There is deliberately **no root `package.json`** and no workspace tooling: every
folder stands on its own, so one project can never break another.

## How a change reaches students

Each folder is wired to its own Vercel project with that folder set as the
**Root Directory**. Push to `main` → Vercel rebuilds only the folders that
actually changed → the live URL updates. The URLs are unchanged from before the
migration, so every link already in Google Classroom still works.

## The one rule that matters

**Do not rename or move a project folder.** Each folder path is registered as a
Root Directory in Vercel. Moving `grade-8/fetch-the-force` to `grade-7/` silently
breaks that site's deploys until the Vercel setting is updated to match.

Grades and units in `projects.json` are *labels*, not folder paths — so if an
activity is filed under the wrong unit, fix the label in `projects.json` and run
`python3 tools/sync-hub.py`. No folder needs to move.

## Scope

School only: GitHub `rward-prog` ("Rob Work") plus the school Vercel account.
Nothing under the personal `robmward@gmail.com` account is touched or referenced
as a dependency.

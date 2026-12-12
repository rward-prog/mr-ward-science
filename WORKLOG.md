# Worklog

Append-only handoff between Claude Code at home and browser Claude at school.
Newest entry at the top. One or two lines is plenty: what changed, where, and why.

Format:
```
## YYYY-MM-DD — where (home / school)
- what changed, and which folder
```

---

## 2026-12-12 — home (Claude Code)
- Consolidated 49 separate `rward-prog` repos into this monorepo, grouped by grade.
- Every existing `*.vercel.app` URL preserved; each Vercel project repointed at its
  folder via Root Directory. No student link changed.
- Built `projects.json` as the single source of truth; `hub/index.html`'s data block
  is now generated from it by `tools/sync-hub.py`.
- Verified: all 38 links that were on the hub before are still on the hub. Added 3
  activities that existed but had never been linked (Whisker Math, French Quiz,
  Murphy Photo Bank).
- Dropped 4 redundant repos: 2 were empty (`6th-grade-test-1-review`, `Spectrum-sort`),
  2 were byte-identical copies of `mrward-believes-in-you` (`mr.-Ward-Believes`,
  `Sites-for-school`).
- Flagged `distance-game-nine` and `test1-review`: live, linked, no source anywhere.
- Left the personal `robmward@gmail.com` account entirely alone, as instructed.

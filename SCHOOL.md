# Working on this at school

No Claude Code, no terminal, limited Claude usage. Everything below works in a browser.

## Making a small edit (no Claude needed)

1. Go to `github.com/rward-prog/mr-ward-science`
2. Press <kbd>.</kbd> — this opens the whole repo in VS Code **in the browser**.
   (Or use `github.dev/rward-prog/mr-ward-science`.)
3. Find the folder in [PROJECTS.md](PROJECTS.md). Edit the file.
4. Source Control panel on the left → type a message → **Commit & Push**.
5. Vercel rebuilds just that folder. Live in about a minute, same URL as always.

That's the whole loop. For typos, numbers, wording, colors — you don't need Claude
at all, and it costs you nothing.

## When you do want Claude's help

Your school usage is limited, so don't paste a whole 50KB `index.html` and ask for a
rewrite — that burns your quota and you get back a file too big to verify.

**Do this instead:** paste the primer below, then *only the function or block you
want changed*, and ask for just the replacement block.

---

### Copy-paste primer

```
I'm editing one activity in my school science repo, rward-prog/mr-ward-science.
It's 46 standalone classroom sites, one folder each, grouped grade-6/ grade-7/
grade-8/ sci-oly/ all-grades/. Each folder is usually a single index.html with
inline CSS and JS — no build step, no framework, no imports.

I'm editing: <PASTE FOLDER PATH, e.g. grade-8/fetch-the-force>

Rules:
- Give me back only the specific block to replace, not the whole file.
- Keep it vanilla HTML/CSS/JS. No new libraries, no CDN links, no build step.
- It must work offline-ish on school Chromebooks. No external requests.
- Don't rename anything or restructure the file.

Here's the block I want changed:
<PASTE JUST THAT BLOCK>
```

---

## Adding a brand-new activity at school

Easiest path that keeps everything consistent:

1. In `github.dev`, create `grade-N/<new-slug>/index.html` and paste your page in.
2. Add an entry to `projects.json` — copy an existing one and change the fields.
   (You can't run the sync script at school, so also add the matching line to
   `hub/index.html`'s `const HUB` block by hand, or just leave it and tell Claude
   Code at home to run `python3 tools/sync-hub.py`.)
3. Commit & push.
4. On the **school** Vercel account: Add New → Project → import
   `mr-ward-science` → set **Root Directory** to `grade-N/<new-slug>` →
   Framework "Other" → Deploy.

Step 4 is the only part that isn't in the browser editor, and it's a one-time
click-through per activity.

## The one thing that will bite you

**Don't drag folders around in the file tree.** Each folder path is registered in
Vercel as that site's Root Directory. Moving a folder breaks its deploys without
any error message. Re-filing an activity under a different unit is a change to
`projects.json`, never a folder move.

## Telling Claude Code at home what you did

Append a line to [WORKLOG.md](WORKLOG.md) when you change something at school. It's
the handoff — it's the first thing Claude Code reads at home.

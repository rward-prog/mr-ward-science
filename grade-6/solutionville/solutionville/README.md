# Solutionville: Power Up

Single-page game for the Flipside Science "Optimal and Sustainable: Renewable Energy Revamp" activity.
Files: `index.html` (the whole game), `firebase-rules-solutionville.json`, this README.

## Put it on robmward.com (manual steps)
1. In your existing GitHub repo (rward-prog), click **Add file > Upload files**.
2. Drag in the whole `solutionville` folder so the path is `solutionville/index.html`. Commit.
3. Vercel redeploys on its own. The game lives at `robmward.com/solutionville/` (or your Vercel URL + `/solutionville/`).
4. No hub entry has been added. Tell me when you want one.

## Firebase (leaderboard)
- The game assumes `https://psquare-5025d-default-rtdb.firebaseio.com`. Compare it with the databaseURL in one of your other games. If it differs, change `FB_URL` near the top of the UI section of `index.html`.
- Scores are saved under `leaderboards/SOLUTIONVILLE`: initials, kWh per $1, kWh, cost, peak anger, time. No names.
- Rules: MERGE `firebase-rules-solutionville.json` into your existing rules (don't replace them). It lets anyone read, lets students add a score but not edit or delete, and rejects impossible scores.
- Reset the board: Firebase console > Realtime Database > delete `leaderboards/SOLUTIONVILLE`.

## Tutorial
First visit on each device plays a 7-step tutorial that students can't skip (they get a confirm, then "Mr. Ward would never let you skip a tutorial"). It remembers completion in the browser, so it won't repeat. The Tutorial button replays it and that replay can be skipped. To see the first-run version again, clear the site's data or use a private tab.

## Teacher view
Add `?teacher=1` to the URL. A Teacher view button appears: why each plant makes what it makes, plus sample plans you can load.

## Rules students will run into
- Needs 100.5M kWh, at most $30M, 3+ kinds of power, no blackout months in the official year, and never fired.
- One dam only. A dam on or east of the salmon spawning spot blocks salmon (a $0.5M fish ladder fixes it).
- Solar goes on roofs. Geothermal and wind may be built over houses, which makes taxpayers angry.
- Leaderboard: more kWh per $1 wins; ties go to lower peak anger. Practice mode (after being fired) is not eligible.
- Save codes store buildings and anger; they are not secure against a determined student.

## Before class
- Open it on an iPad and try: build, Build button, filters, Run the Year, Save code, Plan card.
- Murphy photos load from murphy-photos.vercel.app. If that is blocked, a drawn cartoon Murphy appears.
- Game numbers (output, cost, space) come from the Academy spreadsheet. Wind, geothermal and sun maps are traced from the Academy maps. Output vs. site quality, seasons, events, anger, jobs and CO2 are game estimates.
- Check the Academy's terms for the maps before posting publicly.

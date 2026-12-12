# Solutionville: two versions

Upload BOTH folders to your GitHub repo (rward-prog) next to each other so they sit side by side:

    solutionville/         Classic: matches the paper Academy activity (one budget, one plan, then Run the Year)
    solutionville-mayor/   Mayor mode: a running clock, taxes, roads and build times

The Mayor intro has a "Classic version" button that links to ../solutionville/ (so keep the folders side by side).
No hub entry has been added for either.

## Mayor mode in one minute
- Goal: coal at 5% or less of the town's power for a full 12 months, within 20 game years.
- Clock runs by month (about 5 real seconds per month at 1x). Pause / 1x / 2x / 4x buttons, Space pauses.
- Town fund starts at $12M; each 1% of property tax brings in about $80k a month. Property tax and beach fees bring money in; coal fuel and building cost money.
- Plants take months to build (geothermal 12, dam 8, wind 4, solar 1) and need a road (Road tool: tap a spot, it links to the nearest street, $0.25M per tile, 2 months).
- Homes near big plants (1 mile for geothermal, 0.5 mile for wind) get upset and some move away. A $0.5M community fund halves the range.
- Families ask for rooftop solar (sun bubbles). A rebate slider sets how many ask and what the town pays.
- Anger (both games): each group (Farmers, Wildlife, Beachgoers, Taxpayers) levels off at a set point that depends on what you built and your tax/fee choices. It never climbs forever. The four groups ADD UP, and if total anger reaches 100% the mayor is fired.
- Weather is the same for every student: cloudy week, heat wave, calm spell, drought each year, plus a flood, storm or plant outage in later years.
- Leaderboard: fewest game months to win; ties go to lower peak anger. Path: leaderboards/SOLUTIONVILLE_MAYOR.
- Save codes start with SV2 (Mayor) or SV1 (Classic). They are not interchangeable.
- Solar (Mayor only): each request is bigger than the Academy's single roof. A block of homes is 3x (about 90,000 kWh/yr) and a downtown roof is 15x (about 450,000 kWh/yr). Cost scales with size, so solar is still less efficient per dollar than geothermal or wind, but all the downtown roofs together make about 16M kWh (16% of the town's need). Classic still uses the Academy's numbers.
- Balance (simulated, 1,000 games per setting, after the additive-anger change): mayors who react to angry groups about half the time win about 72% of the time (17% fired, 11% run out of time), usually in about 10 game years (fastest about 3.5, slowest about 13). Mayors who ignore anger win 64% and get fired 34%. Wind-only plans never win; random placement almost never does.

## Firebase
- Merge firebase-rules-both.json into your existing rules (do not replace them). It lets students add a time but not edit or delete one.
- Database URL assumed: https://psquare-5025d-default-rtdb.firebaseio.com (check it against another game; change FB_URL near the top of the UI section of index.html if different).
- Reset a board: Firebase console > Realtime Database > delete leaderboards/SOLUTIONVILLE or leaderboards/SOLUTIONVILLE_MAYOR.


## New in this version
- **The Gazette is a real newspaper (both games).** The Paper tab has a masthead, a lead story with a black-and-white Murphy photo, and a Bulletins column.
- **Yearly edition (Mayor mode).** Every January the game pauses and a full front page pops up: lead story on how the year went, an editorial, what each group is saying, weather looking back and ahead, by-the-numbers, and one funny story ("Local color"). About 35 stories, some triggered by what you built; Mr. Divan stars in several. Past editions live in the Paper tab archive. The stories are in the STORIES list near the top of the newspaper code in mayor/index.html if you want to edit any.
- **Advisors (Mayor mode, Staff tab).** Hire up to 3, paid monthly: Economist ($20k, 12-month fund forecast and warnings), Siting engineer ($25k, shows the expected output number before you build), Community liaison ($35k, about 20% less anger and half-price neighbor fund, shows homes that would be upset), Wildlife scientist ($20k, warnings plus 25% less wildlife anger), Construction manager ($40k, plants finish 25% sooner and cost 10% less, roads 20% less).
- **Energy chain on every plant card (both games):** for example geothermal: thermal to kinetic (steam turbine) to electrical.
- **Exit ticket (both games):** the Exit ticket button makes a printable one-page ticket with questions that use the student's own town. Add ?teacher=1 to see an answer key under it.
- **Solar is a bit harder (Mayor mode):** a block of homes is now 2x the Academy roof (about 60,000 kWh a year) and a downtown roof is 10x (about 300,000). Classic still uses the Academy numbers.
- **Balance (1,000 simulated games per setting):** about 69% of simulated attentive mayors win, usually in about 10 to 11 game years. Advisors help a little (careless-tax mayors win 81% with the construction manager vs 62% without) but are not required. Simulated players are not students, so treat these as a guide.

## Townspeople
Farmers, beachgoers, kayakers, plovers and neighbors pop up speech bubbles. What they say reflects the game: anger, taxes and fees (Mayor mode), a dam blocking salmon, solar requests, coal smoke, upset neighbors.

## Teacher view
Add ?teacher=1 to either URL. Mayor mode adds "+$5M" and "Skip ahead 6 months" buttons (they mark the town as practice so it can't hit the leaderboard).

## Deploy (manual)
1. GitHub: Add file > Upload files, drag in solutionville-mayor/ (and solutionville/ if it is not already there). Commit.
2. Vercel redeploys on its own. Check /solutionville-mayor/ and /solutionville/.

## Before class
- Try it on an iPad: build, the Build button, Road tool, map layers, speed buttons, Money tab sliders, solar bubbles, Save code, Plan card.
- First visit on each device plays a tutorial students cannot skip. It remembers completion in the browser.
- Murphy photos load from murphy-photos.vercel.app; if blocked a drawn cartoon Murphy appears.
- Plant output, cost and space come from the Academy spreadsheet. Maps are traced from the Academy maps. Taxes, fees, build times, roads, anger, neighbors, jobs and CO2 are game estimates.

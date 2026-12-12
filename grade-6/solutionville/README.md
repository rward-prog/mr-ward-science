# Solutionville (two modes, one front door)

Upload the two folders in this zip to your GitHub repo (rward-prog), at the top level of the site:

    solutionville/            <- the mode picker (first page everyone sees)
      index.html              choose Mayor Mode or Classic Mode
      mayor/index.html        Mayor Mode (clock, taxes, roads, solar requests, anger adds up)
      classic/index.html      Classic Mode (budget, one plan, Run the Year; matches the paper activity)
    solutionville-mayor/      <- small redirect so old Mayor links still work (can be deleted later)

Share this link with students: robmward.com/solutionville/  (or your Vercel URL + /solutionville/)

## What changed
- /solutionville/ is now the picker. Classic moved to /solutionville/classic/ and Mayor to /solutionville/mayor/.
- If you already uploaded the earlier Classic to /solutionville/, uploading this folder replaces its index.html with the picker.
- Both games have a Switch mode button on their start screen that comes back to the picker.
- Save codes are separate (Classic SV1, Mayor SV2). Leaderboards are separate (Firebase paths leaderboards/SOLUTIONVILLE and leaderboards/SOLUTIONVILLE_MAYOR). Nothing about Firebase changed.
- First visit to each mode plays its tutorial (not skippable). Each mode remembers completion separately.

## Deploy (manual)
1. GitHub: Add file > Upload files. Drag in the solutionville and solutionville-mayor folders. Commit.
2. Vercel redeploys on its own. Open /solutionville/ and try both cards, then Switch mode.
3. Teacher view: add ?teacher=1 to /solutionville/classic/ or /solutionville/mayor/.

See Solutionville_README_BOTH.md for how each mode plays, balance results and Firebase notes (your current rules are fully open, so the leaderboards work; locking them down is optional).

# Setup: Powering New York (teacher steps)

This folder is NOT part of the website. Do not upload it to GitHub.

## 1. Check the site locally (optional)
Open `energy-poster-project/index.html` in a browser. Everything works except student source suggestions, which need step 2.

## 2. Turn on "Suggest a source" (Google Sheet + Apps Script)
1. Go to sheets.google.com and create a new blank sheet. Name it "Energy Poster Source Suggestions".
2. Click Extensions > Apps Script.
3. Delete the starter code, paste in everything from `Code.gs`, and click Save.
4. In the function dropdown choose `setup`, click Run, and approve the permissions. Your sheet now has a Submissions tab with an Approved checkbox column.
5. Click Deploy > New deployment. Click the gear and choose "Web app".
   - Execute as: Me
   - Who has access: Anyone
   (If your school Google account does not allow "Anyone", use a personal Google account for this one step, or ask your tech office to allow it.)
6. Click Deploy, approve if asked, and copy the Web app URL (it ends in `/exec`).
7. Open `energy-poster-project/js/config.js` and paste the URL between the quotes:
   `window.SITE_CONFIG = { SCRIPT_URL: 'https://script.google.com/macros/s/XXXX/exec' };`
8. Test it: open the site's Suggest a source page, send a test, and see it appear in the sheet.

To approve a source: tick its Approved box. It shows on that topic page right away (give it a few seconds).
To remove one: untick the box.
If you ever change Code.gs, use Deploy > Manage deployments > Edit > New version, so the URL stays the same.

## 3. Change dates
Open `js/dates.js`. Edit the dates (format `2027-01-12`). Leave a date blank (`''`) to hide that milestone. The images and poster-finished milestones are blank now; fill them in when you pick dates.

## 4. Put it on GitHub (web upload)
1. Go to github.com and click New repository. Name it `energy-poster-project`, keep it Public or Private, and click Create repository.
2. Click "uploading an existing file".
3. Open the `energy-poster-project` folder on your computer and drag in its CONTENTS (index.html, the css, js, and downloads folders, the other .html files, and vercel.json). The files should sit at the top level of the repo, not inside an extra folder.
4. Click Commit changes.

## 5. Deploy on Vercel
1. Go to vercel.com and sign in with GitHub.
2. Click Add New > Project, find `energy-poster-project`, and click Import.
3. Leave every setting as it is (Framework Preset: Other, no build command) and click Deploy.
4. Copy the link Vercel gives you and share it with students.
5. Whenever you edit a file on GitHub (the pencil icon), Vercel updates the site by itself.

## Notes
- The site has no names, emails, or logins. Source suggestions store only what is typed in the form, and the form blocks emails and phone numbers.
- Tick marks on checklists are saved only in each student's own browser.
- I could not open links from my build environment, so a few were not tested. All the teacher links come straight from your documents. The EIA Energy Explained pages, the NYS Climate Dashboard, the NYS DEC page, and the EIA New York pages were confirmed by search. Click through the six topic pages once before you share the site.
- Gale (database) has no link because your document did not give one. It is mentioned on each topic page.
- The NYS data page cites the EIA 2024 profile (released November 10, 2025). EIA planned a new release in November 2026. If the page now shows a newer year, update the citation on `nys-data.html`.

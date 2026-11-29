# Build 11.10 — Integration and device acceptance checklist

Status: model/source integration complete; real browser and owner device checks deferred. Never test using private health or financial records in a public repo. Use a separate browser profile and synthetic records. Preserve the installed app and export a backup before any restore.

## Manual browser/device acceptance (pending)
- Confirm Build 11.10 in App Access; service worker installs, apply update and reload without clearing local storage. Verify saved records across update and offline restart; confirm external video links require internet.
- Check Financial income/expense/allocations/transfers/bills, Diary, Goals, backup export and restore in synthetic profile. Confirm balances, drafts, original data and emblem.
- Exercise: manual start, add exercise, strength/timed/hold/round/side reps, save, history, edit/repeat, routine targets, progress. Test whole form vs component time guard.
- Catalog: search/filter, anatomy, video placeholder, encyclopedia, movement reference, personal progress. Check an unmapped neutral entry and a complete form. No playback review required.
- Check-in: missing/stale, uncertain, symptom and explicit urgent concern; no symptom report is not medical clearance. Manual logging remains optional. Check generator eligibility, no match, changed restriction before approval, removing last main activity, review/start.
- Record response before/during/after; discard draft then confirm observation remains; save another session, follow up next day; check map source/side, no duplicate time, recent report exclusion, private report selection and notes off by default.
- Test 360–430px portrait and desktop, native inputs, keyboard focus, tap targets, contrast, reduced motion, notifications in all pillars. Visual revisions only after owner review.
- Do not mark device tests passed unless performed. Traditional movement/recovery eligibility and CSV video review are separate future work.


## Latest baseline and acceptance status — 2026-11-29

Superseding test version: 11.11.8, 5fb8ce90a5dcd8eb2ac2746439c1ef2b4deb07e8. Prior checklist remains useful against this baseline. 183 grouped model/source checks and six-theme isolated browser acceptance passed; 28 candidate screenshots reviewed and targeted four-width input checks passed without page exceptions. Public HTML and service-worker cache version 11.11.8 served HTTP 200. Owner expressed strong visual approval. This is not full installed-device acceptance; offline/update, exhaustive contrast/accessibility and the remaining unperformed manual checks remain pending. Do not repeat completed checks as if never performed, or mark untested workflows passed. See tests/build-11.11.8-smoke.cjs and tests/build-11.11.8-browser.py.

# Exercise encyclopedia — persistent content queue

Project: LifeOS — Life Organizing System. Historical build references below retain their original meaning.

Owner-approved 2026-11-29. Applies to every implementation stage while reference coverage remains incomplete. This is a work plan, not a claim of additional reviewed content.

## Baseline
- Application 11.5, commit 4faa602d78badd33f692dd8459196efa8d085ff1.
- 1,008 built-ins, all classified. 997 have catalog-derived anatomical highlights, 11 neutral.
- Current application labels 4 entries as matched direct video and 6 as source-reviewed instruction records; 1,004 search-only. Playback and independent anatomical review pending. Audit existing pilot sources and correct/downgrade unsupported matches before adding more.
- Keep reference metadata keyed by existing stable IDs. No duplicate entries, copied copyrighted instructions, or personal records.

## Batch workflow
1. Read actual catalog, references, current queue and HEAD. Select a coherent set of 10–15 candidates (5–10 for complicated practices, or fewer when evidence is difficult); split any larger category into numbered batches. Avoid unbounded research runs.
2. For each exercise, inspect authoritative instructional sources and exact-variation video candidates. Record source URL, publisher/title, access date, variant, evidence scope and field-specific status. A search snippet alone is not enough to certify exact form or playback; do not claim playback viewed unless it was. Mark unverifiable or unavailable links search-only, and distinguish editorial review from clinical review.
3. Add original concise description, purpose, setup, technique, mistakes, cautions, equipment and variants only as supported. Review body-region/muscle mapping against sources without conflating involvement and activation. Keep unknown fields explicit; no made-up values, therapeutic promises or individualized suitability claims.
4. Update the offline reference module and, if necessary, additive schema/renderer to accommodate field-specific evidence and reviewed anatomy. Preserve identifiers, drafts, history, restrictions, generator gates and existing UI. Keep the cyberpunk design. No external network dependency for encyclopedia text.
5. Run existing regression checks and new ID/schema/source/link, coverage, exact-variant and fallback checks; distinguish model tests from manual playback/phone tests. Update expected counts rather than hardcoding old coverage. Report counts for candidates reviewed, direct matches, instructions, independently reviewed maps, search-only, and deferred/unresolved.
6. Commit a small complete data patch (versioned 11.5.x if separate before 11.6; thereafter use subpatch of the current release, never downgrade). Update CHANGELOG, AI_HANDOFF, this queue, build labels/cache for actual app changes, and verify deployment. Record batch IDs, evidence gaps and next candidate IDs. Do not silently mark partial work complete.
7. Include one such scoped content batch in each upcoming feature stage. More data-only batches may be run between features when requested; no claim of unattended or background execution.

## Initial work allocation
| Feature stage | Content focus for accompanying batch | Status |
|---|---|---|
| 11.6 | Audit six pilot records, common gym lifts and machine exercises (batch A then B if needed) | Pending |
| 11.7 | Basic mobility, stretching, balance and involved-region review | Pending |
| 11.8 | Baduanjin, Tai Chi and Qigong, individual movements and ordered forms kept distinct | Pending |
| 11.9 | Yoga, Pilates and functional movement | Pending |
| 11.10 | Non-contact martial conditioning, clinician-directed/recovery references and overall evidence audit | Pending |
| Later patches | Remaining gym variants, specialty equipment, cardio, niche movements and deferred sources | Pending |

These are priority suggestions; actual candidates must be chosen from live catalog and evidence. Review one small batch at a time. Do not imply that all records in any discipline will be done by its assigned feature release.

## Next candidate queue
Pilot audit (six existing references; split if necessary):
- fedb:Barbell_Bench_Press_-_Medium_Grip
- fedb:Plank
- fedb:Pushups
- fedb:Pullups
- fedb:Barbell_Curl
- fedb:Dumbbell_Bicep_Curl

Common gym A (8 candidates, pending):
- fedb:Barbell_Squat
- fedb:Barbell_Deadlift
- fedb:Romanian_Deadlift
- fedb:Leg_Press
- fedb:Seated_Leg_Curl
- fedb:Leg_Extensions
- fedb:Standing_Calf_Raises
- fedb:Dumbbell_Bench_Press

Common gym B (6 candidates, pending):
- fedb:Dumbbell_Shoulder_Press
- fedb:Wide-Grip_Lat_Pulldown
- fedb:Seated_Cable_Rows
- fedb:Side_Lateral_Raise
- fedb:Triceps_Pushdown
- fedb:Hammer_Curls

## Batch log
No new content batch completed in this documentation checkpoint. On each completed batch append date, release/commit, candidate IDs, per-field review outcomes, source gaps, coverage totals, tests and next queue. Keep partial entries pending for re-review.


## 11.6 batch A checkpoint — 2026-11-29
11.6: shared pillar-colored borderless input underlines, distinct chevron collapsers, stronger set/exercise dividers, secondary boxed Add entry/set and primary Add exercise. Added optional hold seconds, rounds, left/right reps, routine duration targets, history/progress and AI import/export support; total minutes takes precedence over hold time; reject whole-form and component timed overlap on new saves/imports while preserving old backups. Existing schema 2, storage keys, financial logic and generation gates unchanged. Content batch A partial: four added instructional records (barbell squat, deadlift, machine leg press, dumbbell bench press), three new indexed direct references (deadlift, leg press, dumbbell press); 10 instructions, 7 matched direct, 1,001 search-only, 997 catalog maps, 11 neutral. No playback or independent map review; four remaining gym A records deferred. 66 grouped model checks passed; actual browser/phone layout, playback and installed offline testing pending.
Pilot: all four existing video IDs independently found in NASM indexed results; two Mayo sources matched. Playback not accessible. Remaining A: Romanian Deadlift (NASM description has inconsistent heading; defer), Seated Leg Curl (indexed title only), Leg Extensions (ACE guide retrieved without technique text), Standing Calf Raises (exact machine variation not established). Continue these before gym B or mobility batch. No new body-map review claim.


## 11.6.2 batch A continuation — 2026-11-29
11.6.2 first Guided Neon Simplicity pass: brighter primary actions, quieter boxed secondary actions, explicit selected navigation, active-field label/underline illumination, accent heading bars, collapsible reveal and chevron motion, new-entry highlight, contextual exercise guidance with primary action shifting from Add exercise to Finish & save after recorded entries, routine action differentiation, brief success animation only when storageOK and success severity. Existing open forms, native controls, pillar identities, logo, state schema and business logic retained; respects prefers-reduced-motion. No new theme selector or comprehensive 11.7 alert audit. Content: source-reviewed Romanian deadlift and seated leg curl instructions from ACE, seated leg curl NASM indexed direct match; RDL video withheld due inconsistent description. 12 instruction records, 8 indexed direct matches, 1,000 search-only, 997 catalog-derived anatomical maps; no playback or independent map review. Leg extensions and standing calf raises remain queued. 73 grouped model/source checks passed, including persistence feedback, invalid/incomplete guidance and reference integrity. No actual browser-rendered or phone screenshots, touch/keyboard/contrast or installed offline test in this checkpoint; owner review required.
Next stable IDs: fedb:Leg_Extensions, fedb:Standing_Calf_Raises; seek manufacturer instructions and exact machine variant. Romanian deadlift direct video still unresolved. Then gym B/mobility.

## Owner-assisted YouTube review — 2026-11-29

Owner will watch and verify videos gradually, supply selected direct URLs and return a CSV. Full catalog export: [exercise-video-review.csv](exercise-video-review.csv), based on application 11.6.2 / catalog snapshot 8513cb3a330fc665c64088240e7a54c4b00e75ad. All 1,008 built-in IDs included once, sorted with current priority queue first, 15 rows per batch (68 batches; final batch 3). Every row has the exact application-generated YouTube search URL, 8 existing indexed matches retain their candidate links, and all owner review statuses begin pending because playback was not independently checked. User-created local exercises are not accessible/exported from public repository.

Owner edits only verified_video_url, review_status (verified / rejected / pending), and optionally video_title, channel, reviewed_on (YYYY-MM-DD), notes. Use a direct watch or share URL and check the exact name, equipment, variation and whether whole form or component. Leave exercise_id unchanged. Existing video metadata is a candidate, not owner verification. Return the whole CSV or any subset of rows; do not require all rows complete. Keep pending/rejected as search-only or retain prior supported candidates until explicitly superseded; do not blindly import pending rows. A rejected existing link may be withdrawn if clearly identified. No clinical approval implied.

On return, parse CSV safely, validate exact stable IDs against latest catalog, reject malformed or non-YouTube direct URLs using canonical validator (support valid watch/share formats, convert Shorts only if explicitly validated), check duplicate/conflicting rows and current metadata, preserve prior verified records unless owner explicitly replaces them. Accept owner-reviewed URL without requiring separately source-reviewed instructions: current reference schema validator requires instructionMeta, so implement/test additive video-only records and keep instruction status independent when first returned CSV is imported. Record provenance as owner-reviewed playback, not assistant playback or clinical review; obtain missing title/channel from accessible metadata or label unavailable honestly rather than invent. Preview exceptions, commit eligible rows in small data-only patches with updated coverage, changelog/handoff and cache version, regression tests and deployment check. Never upload private notes or personal records; only public catalog and public demonstration metadata. Continue the exercise content workstream in manageable batches, and preserve the owner's local edited CSV, not overwrite it on future exports.

This checkpoint exports a review template and documents the workflow only; no application code, release version, or verification status changes.



## 11.7 owner deferral
Owner instruction 2026-11-29: table YouTube verification and direct-link research until owner returns reviewed CSV or explicitly resumes. Keep every reference panel and search placeholder visually present. Prioritize interface/functionality; do not block upcoming builds on link research or mark pending links verified. Continue encyclopedia content separately only when requested/appropriate.
No new content in 11.7; previous queue remains intact.

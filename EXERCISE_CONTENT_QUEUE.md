# Exercise encyclopedia — persistent content queue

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

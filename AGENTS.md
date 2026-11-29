# AGENTS.md — LifeOS contributor and AI instructions

These are project instructions for future coding agents and human contributors. Read AI_HANDOFF.md first for the latest state and ROADMAP.md for approved requirements; CHANGELOG.md records release history. Recheck actual source, current branch HEAD and recent commits before touching code. If a conflict exists, prioritize explicit current user instructions, current source for implementation facts, and latest recorded approved decisions for intent; explain unresolved differences rather than guessing.

## Continuity protocol

1. At session start, identify the current application build, UI label, schema and service-worker cache, baseline commit, deployment and outstanding tests. Do not infer app version from documentation-only HEAD.
2. Understand the requested change and its scope. Preserve existing behavior and user-approved visual design. Do not add unrelated features, replace the architecture, or silently advance major builds.
3. Before changing code, inspect the actual relevant functions/assets and check for intervening commits. Use targeted diffs. For multi-file release, create one coherent commit when possible; use a current-head check and non-force update (or a reviewed PR). Never rewrite history or overwrite concurrent work.
4. Test with synthetic data. Inspect syntax, referenced files, ledger invariants, v1/v2 backups/migrations if affected, desktop/mobile layout, navigation, reduced motion and offline/update behavior as applicable. Never report unperformed tests as passed.
5. For each actual app release, update visible build labels if appropriate and sw.js cache version; retain manifest identity and local storage keys. Keep legacy asset paths when necessary for installed shells. For documentation-only commits do not bump app/cache/schema.
6. In the same release commit update CHANGELOG.md (what actually changed), AI_HANDOFF.md (current state, decisions, known issues, tests and next action), and ROADMAP.md (plan/status if changed). For new approved decisions without code, update the handoff/roadmap without claiming implementation.
7. After commit, verify paths and source on main, check Pages deployment for the exact application commit, report deployment state honestly, and note user-device testing still pending when applicable. Record application commit in a subsequent documentation-only checkpoint if exact new commit SHA cannot be known before committing. Do not require a self-referential commit hash.
8. If work stops midway, update AI_HANDOFF.md with completed/remaining tasks, branch or commit, and blockers. Keep Git history as the version control system; do not upload multiple copies of index.html as releases.

## Non-negotiable safeguards

- Public repository: code, synthetic fixtures and nonpersonal brand assets only. No personal financial transactions, private targets, health or diary entries, medical records, user backups, access tokens, or credentials. Do not ask for credentials in chat or embed them in client code.
- Data protection: preserve `LifeOS.live.v2`, legacy fallback, versioned formats, stable IDs and existing balances/history. Do not reset, clear browser site data or migrate without safe validation and recovery. Use explicit consent for imports/destructive actions. No actual transfer of money is implied by internal allocation.
- Financial changes must maintain integer-cent accounting, cash = free + envelope balances, no double counting and no silent monthly resets.
- Exercise UX: simple by default; preserve fast manual weightlifting logging, routine creation/reuse and progress tracking without additional mandatory forms or screens. Advanced movement, readiness and recovery tools are separate or progressively disclosed. Do not bypass generator safety gates or hide known restriction conflicts. See BUILD_11_PLAN.md and BUILD_11_ROADMAP.md. Implement one scoped stage at a time; update roadmap progress at each checkpoint.
- Health guidance and gamification must not imply diagnosis, medical readiness or encourage training through pain.
- Visual changes must preserve original per-blade color/shape and smooth illumination unless owner explicitly requests otherwise; never revert to recolored static module logos. Honor reduced motion.
- Separate user-approved requirements, implemented features, proposed ideas, and verified test results. Never present a proposed or deferred feature as done.

## Standing exercise content workstream — owner approved 2026-11-29

Every subsequent feature build (11.6, 11.7, 11.8, 11.9, 11.10 and later) includes a separate, independently testable exercise reference batch until the backlog is exhausted. See [EXERCISE_CONTENT_QUEUE.md](EXERCISE_CONTENT_QUEUE.md) for the workflow, priorities and next stable IDs. Default 10–15 candidate records per batch; reduce to 5–10 for complex forms/clinical references. This is a practical workload cap, not a quota of verified matches. Never fabricate entries to meet it. Commit and validate each batch independently (or one atomic feature release with separate test results); stop at a safe checkpoint and record remaining candidates if interrupted. Continue feature work without waiting for all 1,008 entries. Reference work does not grant generation eligibility or modify personal data.

## Permanent visual direction — owner approved 2026-11-29

The owner likes the 11.6.1 open/native-style forms and now requests stronger visual hierarchy, neon color/focus, differentiated actions, responsive microinteractions and beautiful, simple explanations for complex information entry. Adopt [LIFEOS_DESIGN_SYSTEM.md](LIFEOS_DESIGN_SYSTEM.md) as a standing design standard: native skeleton, cyberpunk nervous system; guided attention and truthful satisfying feedback, not clutter or compulsive engagement. Next feature checkpoint is 11.6.2 hierarchy and delight pass (planning approved, not implemented), then 11.7 body awareness plus all-module Night City alert audit. Retain open inputs, boxed actions, original emblem and pillar identities, reduced motion, native behavior and data integrity. Theme variants remain future optional work. Continue small exercise content batches alongside feature builds. Owner's positive feedback is qualitative, not exhaustive device testing.

## Owner-assisted YouTube review — 2026-11-29

Owner will watch and verify videos gradually, supply selected direct URLs and return a CSV. Full catalog export: [exercise-video-review.csv](exercise-video-review.csv), based on application 11.6.2 / catalog snapshot 8513cb3a330fc665c64088240e7a54c4b00e75ad. All 1,008 built-in IDs included once, sorted with current priority queue first, 15 rows per batch (68 batches; final batch 3). Every row has the exact application-generated YouTube search URL, 8 existing indexed matches retain their candidate links, and all owner review statuses begin pending because playback was not independently checked. User-created local exercises are not accessible/exported from public repository.

Owner edits only verified_video_url, review_status (verified / rejected / pending), and optionally video_title, channel, reviewed_on (YYYY-MM-DD), notes. Use a direct watch or share URL and check the exact name, equipment, variation and whether whole form or component. Leave exercise_id unchanged. Existing video metadata is a candidate, not owner verification. Return the whole CSV or any subset of rows; do not require all rows complete. Keep pending/rejected as search-only or retain prior supported candidates until explicitly superseded; do not blindly import pending rows. A rejected existing link may be withdrawn if clearly identified. No clinical approval implied.

On return, parse CSV safely, validate exact stable IDs against latest catalog, reject malformed or non-YouTube direct URLs using canonical validator (support valid watch/share formats, convert Shorts only if explicitly validated), check duplicate/conflicting rows and current metadata, preserve prior verified records unless owner explicitly replaces them. Accept owner-reviewed URL without requiring separately source-reviewed instructions: current reference schema validator requires instructionMeta, so implement/test additive video-only records and keep instruction status independent when first returned CSV is imported. Record provenance as owner-reviewed playback, not assistant playback or clinical review; obtain missing title/channel from accessible metadata or label unavailable honestly rather than invent. Preview exceptions, commit eligible rows in small data-only patches with updated coverage, changelog/handoff and cache version, regression tests and deployment check. Never upload private notes or personal records; only public catalog and public demonstration metadata. Continue the exercise content workstream in manageable batches, and preserve the owner's local edited CSV, not overwrite it on future exports.

This checkpoint exports a review template and documents the workflow only; no application code, release version, or verification status changes.



## Current reference work priority
Owner instruction 2026-11-29: table YouTube verification and direct-link research until owner returns reviewed CSV or explicitly resumes. Keep every reference panel and search placeholder visually present. Prioritize interface/functionality; do not block upcoming builds on link research or mark pending links verified. Continue encyclopedia content separately only when requested/appropriate.


## Current approved visual checkpoint — 11.11.7

Read the latest 11.11.7 entry in LIFEOS_DESIGN_SYSTEM.md, AI_HANDOFF.md and ROADMAP.md before editing. Owner approved atmospheric radial gradient instruments, borderless native major sections (especially Budget Envelopes) and distinct neon section separators across the app. Current release is 11.11.7; the atmospheric direction is implemented. The latest checkpoint supersedes obsolete next-build references above; preserve established prior visual decisions and data safeguards.


## Current input design checkpoint — 11.11.8

Preserve the latest implemented four-level guided input hierarchy in LIFEOS_DESIGN_SYSTEM.md: primary inputs prominent, required details compact, supporting fields quiet, optional fields progressively disclosed. Current app release 11.11.8; prior visual rules remain in force.


## Current phase transition — Build 12

Owner approved the 11.11.8 visual baseline and is preparing a health assessment before starting Build 12. Read BUILD_12_HANDOFF.md first alongside the current AI_HANDOFF.md. No automatic Build 12 implementation or fixed health scope. Preserve existing visual standards and safety/data safeguards. Never commit private health or financial information; use synthetic data. This latest checkpoint supersedes stale next-build instructions in historical sections.

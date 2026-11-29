## 11.11.1 — 2026-11-29
- 11.11.1: owner approved visual intelligence; Exercise first in Health, Diary secondary (smaller tab, shorter intro, writing/history retained). Top Settings gear replaces Theme and opens centralized expandable Appearance, Targets & preferences, Motion, App access & updates, Data & backups. Removed duplicate Settings tabs; old Financial settings shortcuts route to central preferences, reserve preference moved there. Quick Log Exercise replaces dashboard Backup, directly opens new workout or resumes unchanged existing draft; manual logging remains optional and independent of generation gates. Backup still in Settings. Unified preferences form uses existing settings/storage and validation, no schema or calculation changes. 152 grouped model/source checks passed. Backup branch backup/pre-central-settings-11.11 at 33c23f28807474278ecc8019590f28b4d4941056. Browser review passed.

## 11.11 — 2026-11-29
- 11.11 Visual Intelligence first pass: six selectable color palettes via top Theme button; original Cybernetic default, appearance preference separate device-local key; preserve emblem, daily welcome and semantic alerts. Shared identity tokens and selected instrument/health/budget accents, not a complete recoloring of every legacy illustration. Seven-day actual income/expense chart with expandable daily values, training rhythm (no streak penalties), project mission completion and proportional category spending bars. Existing finance, health, goals, data/schema, references and manual workflows unchanged. 144 grouped model/source checks passed. Rollback backup/pre-visual-intelligence-11.10.4 at 397c7859915b3be3556f0a6a594c6dc940f93ebd. Browser review passed. Owner direction: future optional top question-mark contextual guidance, toggle on/off, no forced onboarding; deferred until visual refinement. No tutorial implemented.

## 11.10.4 — 2026-11-29
- 11.10.4 — Separate actual category spending from rolling cash reserves and funding targets. Budget cards display recorded spending across unallocated, own and other reserves, by daily/weekly funding period or calendar month for other schedules; financial overview adds spent totals beside reserved balances, and Budgets contains all-category monthly spending summary. Existing category names match by exact case-insensitive name until explicitly linked by stable category ID using budget editor; no category link means unavailable, not zero. General holding budget has no category-specific attribution; all-category summary includes purchases paid from it. Transfers/allocations excluded. Preserve ledger, actual funding source, bill logic, contributions, forecast and recommendation calculations. Add optional spendingCategory property, schema 2 and storage identity unchanged. 137 model/source checks passed. Backup branch backup/pre-spending-visibility-11.10.3 verified at bf5a896d55778247808c7940129f615391cc6a19. Candidate browser review passed.

## 11.10.3 — 2026-11-29
- 11.10.3 visual refinement pass (owner delegated design choices). Verified rollback branch backup/pre-visual-refinement-11.10.2 points to 4bee27f77d8087b78370dbbb6259f900e6a6b248. Command Center quick actions above smaller progress dial with actual daily income/session/project counts, prioritized daily instruments and quieter secondary cards. Compact pillar header/back navigation and tabs, optional allocation disclosure with recommendation auto-opening manual review (no automatic saving), desktop two-column entry form, exercise title/measurement hierarchy and faster nonessential surface animation. Existing 1.5-second welcome, theme, storage, data, ledger, generation and reference logic preserved. 128 model/source checks passed. Candidate browser review passed; details below. No personal data exported by agent.

## 11.10.2 — 2026-11-29
- 11.10.2 — Owner requested 1.5-second welcome charge, dim light while charging and bright neon invitation at completion. Progress ring and glyph stay muted until ready; ready ring, glyph, Enter LifeOS label and System Ready use the existing daily neon accent. Short 180 ms glow transition, steady ready state (no repeated pulse or flash), reduced-motion preference, immediate tap-to-enter and existing exit behavior preserved. No other layout, data or schema change. 125 grouped model/source checks passed; live visual review pending.

## 11.10.1 — 2026-11-29
- 11.10.1 — Owner requested faster welcome-screen animation: progress-ring ignition duration reduced from 3000 ms to 2200 ms of visible animation time. Immediate tap-to-enter, reduced-motion preference, hidden-tab pause and existing exit transition remain unchanged. No data/schema or layout change. 123 model/source checks passed; live timing review pending. Prior 11.10 live Chrome review: five synthetic use cases passed, expanded references and desktop inspected, offline reload worked; Android and complete accessibility/financial acceptance pending.

## 11.10 — 2026-11-29
- 11.10 integration core: universal set metrics now feed body-map involvement (holds, rounds and side reps included), regional reports combine dated recovery, check-in and exercise-response observations with source labels and unknown ratings preserved, body profile links response history. Generated approval requires a main activity, ordered phases, objective/focus and matching budget; cardio-only mixed proposal receives a main phase; low-energy cap remains conservative. Timed routine targets enter timed logging when appropriate and appear in selected JSON/TXT/CSV reports; actual fields stay blank. Drafts visibly warn about current explicit restrictions and recent worsening/stopped responses without blocking ordinary logging. Response linkage checks instance and catalog IDs; deleted workout links identified without deleting observations. 120 grouped model/source checks passed; all 1,008 built-in reference panel renderers checked and 32 service-worker precache paths checked against Git tree (not actual offline browser test). Schema 2, storage keys, manifest identity, financial/diary/goals behavior, catalog, original branding, video CSV and reference data unchanged. 11.9 deployment confirmed success (run 46292957914). Owner deferred visual refinement and video verification. Actual browser/mobile click-through, installed offline/update, accessibility and full alert audit remain deferred; traditional/recovery generation still blocked pending eligibility; no medical clearance or auto load progression. Build 11 functional integration checkpoint, not full device acceptance.

## 11.9 — 2026-11-29
- 11.9 physical response memory core: optional before/during/after and next-day/later observations from active or saved workouts, per-exercise stable IDs, self-reported comfort/change/stopped state, region, discomfort, effort, actual activity minutes and notes. Separate additive exerciseResponses array, validation/backup/restore protection, independent records survive stopped/discarded drafts, link observations to completed session via instance ID, do not double count reported time. History/delete, exercise detail, active workout, saved workout and optional health report (notes off by default). Recent worse/stopped observations exclude that exact exercise from automatic suggestions and recheck before approval for 30 calendar days (conservative implementation choice, not a diagnosis or clearance at expiry); no automatic load increase or restriction override, unknown is not tolerance. Existing manual logging, routine flow, 11.7 check-in and restriction gates preserved. No clinical inference or automatic treatment, no extra eligibility promotion. No video research or visual polish per owner deferral; all 1,008 built-in reference entries unchanged. 108 grouped model/source checks passed. Actual browser/mobile, live alerts, offline and full integration testing pending 11.10; no automatic reminders or background monitoring, next-day follow-up is manually entered. Next 11.10 integration.

# LifeOS changelog

Application release history; documentation-only commits do not change the application version. Earlier details are preserved in ROADMAP.md and Git history. Latest release uses UI label Build 11.8 and cache 11.8.0.

## 11.8 — 2026-11-29
- 11.8 first adaptive general-training generator: separate proposal/review/start or edit-as-manual flow, four functioning general modes (strength, cardio, mixed, mobility/balance), traditional movement and gentle recovery modes explicitly unavailable for automatic selection pending eligibility review. Existing 38 legacy general-training IDs only; no catalog promotion or claim of reviewed clinical demand metadata. Filter equipment, experience, primary muscle focus for main activities, explicit restrictions and text exclusions; prioritize diverse primary muscles; preparation/main/complementary/cooldown when eligible, bounded estimates including rest/setup, optional unused time; lower reported energy reduces proposed volume. No forced candidates, no load prescription, no inference of clinical clearance. Recheck current check-in identity, expiry, restrictions, candidate eligibility and time budget before approval. Remove proposed activities or edit as manual routine; actual measurements remain blank. Legacy generateRoutine retained for regression comparison, UI now uses adaptiveProposal. Existing manual routines/logging, financial and private data/schema 2, 1,008 catalog entries and reference placeholders unchanged. Owner deferred video research and visual polish; no content batch. 96 grouped model/source checks passed. Limitations: no reviewed eligibility for traditional/recovery, no detailed biomechanical demand screening or tolerance learning, no ordered-form generation until eligible, approximate planning not measured duration, one equipment filter, no full browser/device/offline verification. 11.9 response memory next.

## 11.7 — 2026-11-29
- 11.7 first body awareness and Night City alert pass: optional self-reported check-in with symptom/urgent-concern choices, sided regions, optional discomfort/energy, provoking movement and notes; history, delete, backup validation, opt-in health-report export with private notes omitted by default. Additive bodyCheckins key (schema 2, no migration); four-hour/same-local-day expiry, missing/stale/uncertain/symptom gates pause automatic generation, explicit urgent concern stops generation, only current no-symptom/no-concern report passes check-in gate (not clearance); existing explicit restriction filtering preserved; manual workouts/routines remain unchanged. Four-hour expiry and conservative gate are implementation choices, subject to owner review. Shared Night City alert surfaces and semantic labels, update existing financial shortfall/body-map/restriction visuals, preserve toast feedback and native browser dialogs. Reference deck visibly groups anatomy, video placeholder, movement reference where applicable, encyclopedia and separate personal progress; no video research, links or catalog content changes by owner instruction. 1,008 built-ins, 8 indexed matches, 1,000 search-only, 12 instruction records; CSV verification deferred. 84 grouped model/source checks passed; full browser/device layout, complete alert-path audit, real keyboard/touch/contrast and offline testing still pending. No clinical screening or medical advice, no adaptive generation or response-memory implementation yet.

## 11.6.2 — 2026-11-29
- 11.6.2 first Guided Neon Simplicity pass: brighter primary actions, quieter boxed secondary actions, explicit selected navigation, active-field label/underline illumination, accent heading bars, collapsible reveal and chevron motion, new-entry highlight, contextual exercise guidance with primary action shifting from Add exercise to Finish & save after recorded entries, routine action differentiation, brief success animation only when storageOK and success severity. Existing open forms, native controls, pillar identities, logo, state schema and business logic retained; respects prefers-reduced-motion. No new theme selector or comprehensive 11.7 alert audit. Content: source-reviewed Romanian deadlift and seated leg curl instructions from ACE, seated leg curl NASM indexed direct match; RDL video withheld due inconsistent description. 12 instruction records, 8 indexed direct matches, 1,000 search-only, 997 catalog-derived anatomical maps; no playback or independent map review. Leg extensions and standing calf raises remain queued. 73 grouped model/source checks passed, including persistence feedback, invalid/incomplete guidance and reference integrity. No actual browser-rendered or phone screenshots, touch/keyboard/contrast or installed offline test in this checkpoint; owner review required.

## 11.6.1 — 2026-11-29
- 11.6.1 visual correction following owner device feedback: replace prior field-only CSS with open form surfaces (remove side/bottom borders, rounded boxes, panel fills and shadows on entry forms); use pillar-scoped bright divider colors rather than root-resolved accent; clear exercise/set/collapser containers with strong horizontal separators; retain boxed actions, data-only cards, native checkboxes and dialogs, extend input rules to budget editor and app access. Show current build and update-ready text. Cache 11.6.1; no storage, accounting, workout data, catalog or eligibility changes. Syntax and source checks passed; representative 360px Chromium fixture with prior conflicting rules verified input edges, open form panels, retained buttons and data card, chevron container and financial/health/goals colors. Full deployed app and actual phone rendering not tested (network inaccessible from browser test environment). Owner review pending; do not advance to 11.7 until visual result approved. Existing service worker requires explicit apply for cached clients; don't clear site data.

## 11.6 — 2026-11-29
- 11.6: shared pillar-colored borderless input underlines, distinct chevron collapsers, stronger set/exercise dividers, secondary boxed Add entry/set and primary Add exercise. Added optional hold seconds, rounds, left/right reps, routine duration targets, history/progress and AI import/export support; total minutes takes precedence over hold time; reject whole-form and component timed overlap on new saves/imports while preserving old backups. Existing schema 2, storage keys, financial logic and generation gates unchanged. Content batch A partial: four added instructional records (barbell squat, deadlift, machine leg press, dumbbell bench press), three new indexed direct references (deadlift, leg press, dumbbell press); 10 instructions, 7 matched direct, 1,001 search-only, 997 catalog maps, 11 neutral. No playback or independent map review; four remaining gym A records deferred. 66 grouped model checks passed; actual browser/phone layout, playback and installed offline testing pending.

## 11.5 — 2026-11-29
- 11.5 core implemented: optional practice/discipline/style, region, purpose, posture, intensity, impact, movement demand and restriction filters; active recorded restriction match is not clearance; reset, existing search/quick-add and navigation retained. Add offline stable-ID reference module and encyclopedia panel with honest pending states. 1,008 built-ins unchanged; 4 public indexed NASM direct references matched by title, channel and technique text (playback not independently tested), 1,004 search-only, 6 source-reviewed instruction records, 997 catalog-derived anatomy maps and 11 neutral. No clinical review or generator eligibility change. 57 grouped model checks passed; real browser/phone, playback and installed/offline tests pending. Initial 25–50 video target not reached; progressive 11.5.x data batches remain open.

## 11.4.2 — 2026-11-29
- Added an optional collapsible Video demonstration panel after body maps, safe external YouTube links, canonical direct-link validation and reviewed-metadata rendering (synthetic fixtures only). All 1,008 built-ins currently have explicitly labeled search-only fallback; zero verified direct videos. Custom entries receive a URL-encoded search; no catalog match means no panel. No autoplay, iframe, API key, automatic network request, catalog changes, storage migration, generator or finance changes. 45 grouped stub-DOM/model checks passed, including the prior 37; browser/phone and installed/offline verification pending. 11.5 next: classification, advanced filters, reviewed encyclopedia fields and first verified video batch.

## 11.4.1 — 2026-11-29
- Add offline schematic exercise anatomy with two views, primary/secondary muscle fills and involved-region outlines. 997 entries highlight areas, 11 neutral; all built-in tags recognized. 37 model checks passed. Mapping is catalog-derived, not clinical review. Phone visual testing pending.

## 11.4 — 2026-11-29
- Simplified training menu and expandable advanced tools; detail navigation preserves routine/workout destination and library state. Existing progress/history available. 30 grouped model checks passed; device test pending. Body diagrams and video panels deferred to 11.4.1 and 11.4.2.

## 11.3 — 2026-11-28
- Add 58 source-linked exercises across eight disciplines; 1,008 built-ins, all 950 prior entries identical. Existing manual logging and filters; no generator expansion or clinical clearance. 32 grouped model regression checks passed. No app script, manifest or local data changes; device testing pending.

## 11.2.1 — 2026-11-28
- Refreshed Android launch icon assets and manifest. No app JavaScript, data schema, feature or in-app art changes. Device confirmation pending.

## 11.2 — 2026-11-28
- Add 56 source-linked traditional movements and four ordered form records included in that count; total catalog 950. Discipline search, form references and inherited component restrictions; manual logging only, no clinical or generator eligibility claim.
- Expense recording defaults to unallocated funds, optional reserved funds/tax details expandable; actual spending analytics by period and category, existing allocation policy unchanged.
- Night City semantic alert colors and toast severity, inline and PWA notices; Cybernetic pillar identity unchanged.
- 24 grouped model tests passed; device/browser/PWA testing pending. No storage schema or financial balance changes. See BUILD_11_ROADMAP.md and MOVEMENT_CATALOG.md.

## 11.1 — 2026-11-28
- Add separate movement catalog schema 1, five source-linked pilot entries, alias search and compatibility with existing manual timed logging.
- All 889 legacy entries preserved, total 894 built-ins. Pilot explicitly generation-ineligible; unchanged existing generator, state schema and ordinary gym UI.
- Add reproducible model smoke test and source notes. Model checks passed; real browser/device and offline install pending.

## 10.4.1 — 2026-11-28
- Replaced static module logo swaps with independently animated native-color image layers; inactive artwork fades to 23%, active blade stays full brightness, home restores all colors.
- Preserve welcome, app icons, data and logic. Respect reduced motion.
- App commit `7c2dc6a`; Pages deployment succeeded. Component preview reported tested; owner device confirmation pending.

## 10.4.0 — 2026-11-28 (superseded visual approach)
- Added isolated static module artwork; dark neutral inactive blades and active glow. Owner clarified original colors and animation must be retained. Superseded by 10.4.1.
- App commit `aa604f6`.

## 10.3.2 — 2026-11-28
- Restored HD branding throughout; optimized 4096 PNG and SVG master in repository; 768px in-app art; versioned 192/512/maskable icons, legacy aliases and offline cache.
- App commit `4f8b3de`; Pages succeeded.

## 10.3.1 / 10.3.0 — 2026-11-28
- Updated install/launcher/favicon/touch icons and manifest revalidation; fixed stale welcome version label.
- App commits `4ecd192`, `abab492`. Preserve installation identity and storage.

## 10.2
- Visible-frame welcome animation timing; system/always/off motion settings and replay. Owner identified Android reduced-animation setting as cause of missing reveal.
- App commit `ee957ad`.

## 10.1
- Three-second welcome, larger illuminated daily glyph, remove graph and percentage display.
- App commit `16d959e`.

## 10.0
- Cybernetic identity, circular emblem, module accents, welcome and app icons. Rolling envelope funding and recurring bills are present in current code; consult repository history for individual financial changes.
- App commit `b1762a5`.

## 09.8 through 09.3
- 09.8: reviewed AI health imports and portable reports.
- 09.7: body profile, measurements, region map and recovery restrictions.
- 09.6: exercise history graphs, XP, milestones and missions.
- 09.5: routine builder, generator and import; search refinements.
- 09.4: exercise library and free workout logging.
- 09.3: Diary, simplified Health navigation and theme/spacing updates.

## Documentation checkpoint — 2026-11-28
- Added AGENTS.md and AI_HANDOFF.md, consolidated release history, corrected stale roadmap status and linked handoff in README. No application code, cache, schema or asset changes.


11.10.3 candidate browser acceptance: exact candidate index.html 0b5dbcd5df5e88ac44bbe3d7facb0750a11cd473 served by Playwright route interception with unchanged production assets and service workers blocked in isolated Chrome contexts on authorized desktop. Five workflows passed: $150 income, $100 suggested allocations, $10 expense, diary, workout/reference and project creation. Recommendation opens disclosure and balances verified, 412px mobile plus 320px overflow checks and 1440px desktop two-column form inspected; no page exceptions. Screenshots inspected. No personal data accessed or changed. Actual deployed PWA update, installed Android, accessibility and exhaustive acceptance pending. Backup branch retained.


Browser acceptance: exact candidate 31c70520caac04eef5177d42d8e7ca2c8860b4fc loaded via Playwright route interception with unchanged production assets in isolated Chrome mobile context (412×915; service workers blocked). Verified $300 income, $65 grocery purchase from unallocated cash with zero reserve, edit $300 funding target and save stable category link, create unlinked Allocated Funds, allocate $40 groceries and $50 holding, $20 groceries paid from holding and $10 from own reserve. Final $95 spent, $30 grocery reserve, category summary/overview and persistence after reload confirmed; no page exceptions or horizontal overflow. Inspected rendered card. All 137 model/source checks rerun on final candidate. User's actual data untouched. Existing recommendation and target semantics unchanged; manual targets remain reserve targets, not spending limits. Live PWA update and actual Android acceptance pending.


11.11 browser acceptance: exact candidate 4bbfd0a3f01fb649e9d1d565f6829481c3c9f70f routed into isolated Chrome on authorized desktop with production unchanged assets and service workers blocked. All six palette switches verified via computed identity color, emerald preference persisted after reload, synthetic ledger identical after all switches, $150 recorded income and $25 expense charts verified, category bars and budget summary verified, all pillar views navigated, no horizontal overflow at 412px and 320px and desktop 1440px viewport inspected, no JavaScript page exceptions. Screenshots inspected. Actual Android, deployed service worker update, motion timing and exhaustive contrast review pending; some legacy fixed accents intentionally retained. Private records not accessed. Tutorial remains deferred.


11.11.1 browser acceptance: exact candidate 60e3a60ac77b139dce0dad4bb8a107dea1f24fcc routed into isolated Chrome on authorized desktop with unchanged production assets and service workers blocked. Exercise-first tab and secondary Diary writing/save verified. Quick Log Exercise creates empty draft and resumes existing draft byte-for-byte after logging a set. Central Settings verified palette changes, income/exercise/savings/haptics preferences save, welcome animation setting persistence, downloaded synthetic JSON backup contains existing workout, no duplicate module Settings tabs, old App Access opens correct group. Reload persistence, 412px and 320px viewport without horizontal overflow, zero JavaScript exceptions. Screenshot reviewed. 152 grouped model/source checks passed. No personal records accessed or changed. Actual Android and installed update path pending. Backup branch retained. 11.11 deployed successfully (run 46304558600).

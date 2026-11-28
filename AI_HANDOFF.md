# LifeOS — AI handoff / current project state

**Last reconciled:** 2026-11-28. **Application release:** 11.2.1 (UI label: Build 11.2.1). **Schema:** 2. **Cache:** 11.2.1.
**Application baseline commit:** 11.2.1 release commit to be recorded after publication; previous release fb5635096bc6bc054ecbfd890071e8f2f72ad421.
**Deployment:** 11.2 Pages succeeded; 11.2.1 verification pending.

Repository: https://github.com/DuhCreativez/LifeOS · Production: https://duhcreativez.github.io/LifeOS/

## Start here in every new chat

Read AGENTS.md, this file, ROADMAP.md and CHANGELOG.md, then inspect current main HEAD, relevant source and deployment status. Repository code and explicit user decisions outrank recollections of chat. The owner may have changed files since this snapshot. Do not recreate LifeOS from scratch, revert to an earlier build, or assume a pending idea was approved. Ask only for truly missing decisions. Build 11 direction has been supplied: expand Exercise with Baduanjin, Tai Chi, martial arts and other movement disciplines, richer filtering and pain-aware generation. Read BUILD_11_ROADMAP.md for the incremental release order and BUILD_11_PLAN.md for detailed requirements. Owner approved overall direction and mandated simple everyday gym logging/routine/progress UX with advanced tools separate; detailed designs are not yet implemented.

## Product and architecture

LifeOS is a personal, gamified operating system for tracking life, not a conventional game. Mobile-first, installable browser/PWA app, near-black retro-futurist cyberpunk instrumentation (dials, graphs, floating glass panels, tactile buttons). Works on desktop and mobile. No framework/build server required: the app's HTML, CSS and JavaScript are in index.html; exercises.js bundles the exercise catalog. GitHub Pages serves the root. The public repository holds code and nonpersonal assets only. No login, server-side personal database, automatic cloud sync, paid AI API or actual bank integration is implemented.

| Area | Current capabilities |
| --- | --- |
| Command Center | Unified overview, Life Bank, daily targets, module progress rings and navigation |
| Financial | Overview, Income, Expenses, Bills, Budgets, Accounts, Taxes, History, Settings |
| Health | Diary and Exercise only; Exercise includes catalog, workout logging, history, routines, progress/missions, body profile, recovery and AI/health reports |
| Goals | Projects, Money, Dreams, Notes, Settings; some goal screens are simple links or notes rather than comprehensive dedicated planning systems |

## File map

- index.html: app UI, CSS, navigation, state, migrations/validation, financial logic, diary, exercise and health exchange, welcome and header animation.
- exercises.js and LICENSE.exercise-db.md: offline catalog and license; source images not bundled.
- manifest.webmanifest: installation identity, icons and launch metadata. Keep id/start_url/scope at ./ unless explicitly planned.
- sw.js: versioned offline shell; bump cache for actual app changes; precache only existing paths; keep compatibility with previous installed shells.
- assets/brand/: optimized 4096px PNG master and separate SVG tracing; not the same artwork byte for byte.
- lifeos-cybernetic-768-v103.png: active full-color HD welcome and header source. 192/512/maskable v103 files serve installed icons. Legacy aliases remain for old shells.
- brand-*-v103.png and brand-*-v104.png: historical static variants, no longer used for the live header animation; retained in cache for compatibility.
- README.md, AGENTS.md, AI_HANDOFF.md, ROADMAP.md, CHANGELOG.md: documentation and continuation system.

## Data and financial invariants

Primary localStorage key `LifeOS.live.v2`; legacy fallback `LifeOS.live.v1`; data version 2, upgrade() accepts versions 1 and 2. Welcome motion preference is separate: `LifeOS.welcomeMotion.v1` (system/on/off). Data lives on the current browser/origin/device; never reset or rename keys merely for a visual update. Backup and restore require explicit user action. Use synthetic fixtures, not real personal records.

Core arrays: accounts, sources, budgets, categories, ledger, projects, notes, health, valuations; settings also stored. Monetary values are integer cents. IDs must be stable/unique, referenced records must exist, cash must equal unallocated funds plus all budget balances, and validated account/budget/free balances are nonnegative. totals() derives balances from ledger transactions (income, opening, expense, allocate, budgetMove, accountMove). Net worth includes cash plus asset valuations less debts; budget earmarks are not extra cash. mutate() clones, validates, commits and refreshes. Invalid/unavailable storage may fall back to an empty in-memory state; protect the original data and surface errors, never save over it silently.

Approved financial behavior:
- Multiple editable income sources, daily entries or per-job entries, central Life Bank, consolidated net worth and practical available-to-spend views.
- All envelopes roll forward. Do not zero balances at month boundaries; recurring funding goals and bill occurrences are distinct from balances.
- Funding recommendations protect configurable cash floor, set aside tax for self-employment, fund overdue bills, pace upcoming required targets by date/priority, fill remaining needs, then optional budgets and configured savings/holding destination. User can change and approve amounts before saving. New-income recommendation uses new money; separate Allocate Funds can use existing unallocated cash. No implied external bank transfer.
- Bills support daily, weekly, biweekly, monthly, annual and one-time occurrences; payment history linked to due occurrence/schedule. Avoid double counting and destructive schedule changes.
- Optional envelopes can be created, edited, paused or archived with explicit disposition of balances and preserved ledger history. Confirm actual behavior in budgetAction()/changeBudgetRules() before altering.
- Generic fresh-state defaults are not the user's actual budget. Personal targets, balances, bill schedules and private preferences belong in local app data only.

## Health and AI

Diary is a calm writing space: date, optional well-being rating, separate history and explicit text export. Routine and Food navigation removed/deferred; do not erase old records. Workout routines are within Exercise. Catalog now has 950 built-in entries (889 unchanged legacy, five pilot and 56 traditional movement/form records), plus user-created entries. Preserve stable exercise IDs, logged units, sets, draft/history and routine records. Routine generation is reviewable and respects explicit exclusions; no injury-safe guarantees. XP/levels/phases are game metrics, not medical clearance. Body map and recovery observations reflect self-reported/logged data; no diagnosis.

Exchange formats: lifeos-health-import-v1 and lifeos-routine-v1 for reviewed imports; lifeos-health-report-v1 for reports, not restorable backups. Validate, detect duplicates, preview and require explicit approval before append. Export TXT/CSV/JSON and browser print/PDF; diary/notes opt-in, financial data excluded from health reports. No medical document vault, FHIR compliance, or direct AI integration yet. Keep sensitive health and diary data local/private.

## Approved visual identity (do not redesign without permission)

Cybernetic palette: Financial neon violet #A500FF (top blade); Health ice blue #45E8FF (left blade; Diary UI uses calmer teal); Goals crimson #FF1744 (right blade). Welcome and Command Center use all three colors. Header must remain a single consistent emblem and wordmark. Command Center/back/navigation and module themes retain their animated accents.

Welcome: near-black, daily planetary glyph and focus message, 3-second decorative ring reveal, large glyph glows when complete; no graph or percentage counter. Entry not blocked by decorative animation. Visible-time frame handling and system/on/off preference; Replay welcome available. User confirmed Android reduced-animation setting caused earlier missing animation.

**Latest correction, 10.4.1:** Do not substitute static recolored logos. Header is inline SVG using the exact same HD image for base + three clipped blade layers. The active blade preserves its native color and full brightness; inactive parts retain native colors at 23% opacity. Fade outgoing blade before incoming brightens; home restores full color; respect reduced-motion. Core and ring are dimmed with base in module mode. Earlier 10.4 static grayscale and recolor approach was superseded by this user clarification. Current clipping geometry/CSS are in index.html. This is not an invitation to redesign the logo.

## Status, known limitations and next steps

- Repository baseline and successful Pages deployment verified; no user confirmation yet that latest 10.4.1 animation looks correct on phone/desktop. Prior component preview was reported as tested in Chromium, not an end-to-end app regression test. Device-specific launcher caching may persist.
- Build 11.1 model smoke tests added at tests/build-11.1-smoke.cjs. Executed extracted application logic with stub DOM/storage: syntax, ID preservation, metadata validation, search, custom collisions, deterministic generator parity, strength/timed logging, routine edit/reuse, v2 backup roundtrip and legacy routine, restriction matching, financial totals parity and offline path/version checks passed. No real browser click-through, actual offline install or device tests completed.
- Build 11 overall plan approved; simplicity of basic gym logging, routine creation/use and progress tracking is a binding requirement. Advanced recovery and readiness are separate/progressively disclosed; shared catalog/history and safety gates remain. Owner requested small releases; BUILD_11_ROADMAP.md now defines 11.1–11.10 and supersedes old five-stage execution numbering. 11.1 foundation implemented: movements.js with schema 1 and five source-linked entries, 889 legacy IDs retained, basic alias search and existing timed logging. All pilot entries generation-ineligible and not clinically reviewed. Existing generator unchanged. 11.2 implemented with Qigong/Tai Chi, Financial tracking and Night City alerts; next 11.3 after review, eight stages pending. Existing 11.1 device testing remains pending. Food/calorie tracking, medical record security and direct AI integration remain deferred.
- Keep this file current after every meaningful change, release or accepted design decision. If interrupted, record status, exact file/branch/commit, unfinished steps and tests not run. See AGENTS.md for release procedure.

## New-chat continuation prompt

“Continue LifeOS at https://github.com/DuhCreativez/LifeOS. Read AGENTS.md, AI_HANDOFF.md, ROADMAP.md and CHANGELOG.md from the latest main branch. Verify current code and deployment, preserve my existing data and approved design, and continue from the current build without starting over.”

## 11.1 catalog checkpoint
- New files: movements.js, MOVEMENT_CATALOG.md, tests/build-11.1-smoke.cjs. Source-linked metadata from NHS/ROH, no copied instructions/media. Current source count 894, no schema migration. Catalog is additive; existing manually logged routines remain available. No new advanced UI or adaptive selection in this stage. Clinical mapping, complete ordered forms, real device testing and full UI regression remain pending.


## Financial follow-up — expense tracking vs funded budgets (approved for 11.2, 2026-11-28)
- Owner raised the distinction between spending categories (e.g. groceries, gasoline) and budgets that intentionally reserve money. Wants to record actual spending without necessarily prefunding a category.
- Current implementation already permits recording an expense by category from Unallocated Funds and reports all-time category totals. Proposed UX: make ordinary expense entry simple (amount, category, account/date), make optional funding-source selection clear, and show actual category spending by selected period (day/week/month/custom), independently of budget targets. Keep optional budgets/reserves and recurring bill obligations distinct; a category may coexist with an optional funded envelope without double counting expenses.
- Important open design issue: the recommendation engine currently sends surplus to the configured savings/holding destination after required and optional targets; a tracking-only expense needs accessible unallocated cash. Consider a user-configurable operating/spending cash buffer before surplus allocation; preserve manual review and required funding. Do not assume existing grocery/fuel envelopes should be deleted or funded amounts reclassified. Any conversion must explicitly dispose of remaining balances, preserve all ledger IDs/history, and be reviewed by owner.
- Owner approved including this improvement in Build 11.2 alongside Qigong and Tai Chi. No Financial code, balances or storage changed yet. See BUILD_11_ROADMAP.md for scope and tests.

## 11.2 — Night City system alert palette (owner-approved scope addition)
Owner requests error and warning messages use the saved Night City palette, with a strong preference for yellow warnings/errors and discretion to assign hot pink where appropriate. Proposed semantic mapping for implementation: Neon Yellow #F5FF00 for warnings, recoverable validation errors, insufficient funds, and actions requiring attention; Hot Pink #FF007F for blocking failures (save/import/restore failures, rejected operations), and explicit destructive-action warnings; Electric Blue #008CFF for neutral information or system/update status, not errors. Reserve these semantic colors for notifications rather than recolor the Financial/Health/Goals identities; Cybernetic remains the primary theme. Success messages retain existing success treatment or neutral text. Use dark backgrounds with readable high-contrast text, restrained glow/borders, severity icon and explicit label/message (never color alone). For electric blue and hot pink use lighter foreground text where required for contrast; keep exact palette accents on borders/icons. Respect reduced motion. Audit toast(msg) and its callers, inline validation, notices, AI import status, funding/restriction warnings, and app update messages; classify by actual outcome, not string matching alone. Avoid styling all notices as errors. Preserve native form validation and existing message content/behavior, safety gates and ledger logic. No new alert severity should imply clinical diagnosis or hide a blocking warning. Test across all three pillars and phone layout, including error, warning, info and success examples. Implement with 11.2; no code change in this documentation checkpoint.

## 11.2 implementation checkpoint — 2026-11-28
- Application version 11.2; cache 11.2.0; local database schema remains 2. 950 built-in exercises = 889 unchanged legacy + five 11.1 entries + 56 new records (52 distinct traditional components, four complete/reference forms). Baduanjin: eight core movements plus opening/closing, 10 ordered steps; simplified Tai Chi: 23 distinct postures, 24 steps (Single Whip repeated); Liu Zi Jue: six sounds and a sequence; Wu Qin Xi: ten animal movements, opening/closing and transition, 16 ordered steps with repeated transition. All new entries source-linked, not clinically reviewed and explicitly excluded from automatic generation. Ordered form list and source links on exercise detail; discipline filter is collapsible, aliases searchable. Forms can be logged as a timed activity; UI advises not to double-log components and whole form. Automated time-deduplication and richer routine timing remain 11.6. Further styles, including Yi Jin Jing, can be sourced in future batches. No therapeutic claims or prescribed doses.
- Financial: ordinary expenses use Unallocated Funds by default; reserved funds and tax/extra detail controls are expandable, existing bill workflow retained. Actual category totals for today, Monday-start week, month, year, all time or custom date range; each expense counted once, allocation/transfer excluded. Existing cash floor is now labeled everyday spending/minimum unallocated cash; no value, distribution algorithm or existing funded envelope changed. Existing confirmation below cash floor retained. Further automatic buffer policy or envelope conversion requires explicit owner decision. No migration.
- Night City: yellow #F5FF00 for correctable errors/attention, pink #FF007F for storage/restore and update failures and destructive-button accents, blue #008CFF for informational notices, neutral/teal success. Semantic toast labels and status roles, dark backgrounds; inline allocation/transfer, profile restrictions, invalid AI import and PWA notices styled. Native browser validation/confirm dialogs remain system-controlled and are not redesigned. Cybernetic pillar colors, header animation and manifest unchanged.
- 24 grouped model-level regression checks executed on actual extracted app code using stub document/storage: syntax, catalog IDs and validation, aliases/discipline, form order/references, legacy search/generator parity, strength and timed logging, routine reuse, backup roundtrip, child restrictions, direct/funded/bill spending and six period choices, invalid dates, insufficient funds, bill progression, recommendation and ledger parity, UI markup, semantic alert styles and offline asset/cache checks. Reproducible tests/build-11.2-smoke.cjs; 11.1 script pinned to its historical release. No real browser click-through, actual PWA install or device visual validation performed. Next: owner test/review 11.2, then 11.3 expanded disciplines; separate follow-up if required.

## 11.2.1 — Android launch icon optimization (2026-11-28)
Owner confirmed pixelation occurs on native Android splash before custom welcome. Icon-only patch: regenerated from existing full-color HD master; new versioned 192/512/1024 standard PNGs and 512/1024 maskable PNGs, archived 2048 JPG working master. Existing manifest identity, old asset paths, in-app artwork, application JavaScript and data schema 2 preserved. Manifest icon URLs, favicon/touch references and offline cache updated to 11.2.1. Image dimension/integrity and script identity checks passed in preparation; native Android splash and installed-package refresh remain unverified. Chrome may update its installed icon independently of the web shell. Do not uninstall or clear storage; export full JSON backup before any potentially destructive action. Next main stage remains 11.3.

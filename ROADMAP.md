# LifeOS — Development Roadmap

Approved direction: November 28, 2026. Maintain this living document as the source of truth for upcoming builds. Current application release: Build 11.4 (cache 11.4.0); Pages and device verification pending.

| Build | Status | Scope |
| --- | --- | --- |
| 09.3 | Released — phone testing pending | Diary, simplified Health navigation, animated section color transitions, global button spacing |
| 09.4 | Released — phone testing pending | Exercise library, custom exercises, free workout logging |
| 09.5 | Released — phone testing pending | Reusable routine builder, filtered/randomized routine generator, routine import |
| 09.6 | Released — phone testing pending | Individual exercise graphs, goals/missions, experience, developmental phases |
| 09.7 | Released — phone testing pending | Physical profile, body measurements, muscle/body map, injuries and recovery |
| 09.8 | Released — phone testing pending | AI-assisted structured imports, portable health reports, medical record exchange |
| 10.0 | Released | Cybernetic visual identity, selected circular logo, app icons, welcome portal and module accents |
| 10.1 | Released | Three-second welcome and larger illuminated glyph |
| 10.2 | Released — Android cause confirmed by user | Welcome motion settings and visible-frame timing |
| 10.3 | Released | Installed icon refresh and HD branding |
| 10.4.0 | Superseded | Static isolated logo variants |
| 10.4.1 | Pages deployed — device confirmation pending | Animated original-color blade illumination |
| 11 | In progress — 11.3 implemented | Universal movement library, expanded filters and pain-aware adaptive exercise generation; see BUILD_11_ROADMAP.md and BUILD_11_PLAN.md |

## 09.3 — Health and Diary
- Remove Routine and Food from Health navigation; preserve existing records and backup compatibility. Defer nutrition/calorie tracking. Workout routines will belong within Exercise.
- Rename Work to Diary. Simple open writing space, automatic editable date, optional well-being rating, save entry. No job/activity/minutes fields. Keep previous entries out of the writing screen; separate history and export views.
- Explain purpose: a personal space to reflect, release stress, record experiences and voluntarily share selected entries with an AI for reflection and well-being support, not professional diagnosis.
- Export individual entries, date ranges, or all as readable text; no automatic sharing.
- Preserve fixed backdrop, floating glass panels, tactile controls and neon cyberpunk identity. Financial violet/pink, Diary teal/emerald, Exercise electric blue/cyan. Smooth ~0.5 s color and panel transitions, subtle circuitry/grid texture; respect reduced-motion preferences. Diary remains calm and spacious.
- Consistent 8–12 px individual button gaps, 12–16 px between groups, room for glow and shadows.

## 09.4 — Exercise foundation
- Review public-domain Free Exercise DB (https://github.com/yuhonas/free-exercise-db), verify data and image licensing before bundling; target extensive searchable archive, with strength, cardio, mobility, flexibility and bodyweight categories.
- Exercise search/filter by muscle group, equipment, activity type. Support user-created exercises.
- Free workout: choose and log exercises as you train. Support appropriate measurements: sets, reps, resistance/weight and units, duration, distance, assistance, perceived difficulty, notes. Retain prior records and units.
- History separate from active logging; stable exercise IDs, migration and backup validation.

- Implementation: 888 offline catalog entries (876 source entries and 12 LifeOS additions), custom entries, persistent draft, per-set measurements, unit conversion, editable workout history. Existing records retained. Source images and instructions deferred; source text license retained in LICENSE.exercise-db.md.
- Follow-up design corrections included: centered Diary date, darker Health backgrounds, brighter neon borders, active navigation accents. Future logo and welcome refresh remain separate.

## 09.5 — Routines
- Users create, name, edit, reuse their own workout routines.
- Generator can create focused or randomized routines, filtered by muscle group, equipment, experience, time, objective and recorded limitations as those become available. Allow preview and editing, not arbitrary unsafe exercise combinations.
- Support reviewable routine imports; structured exchange expanded in 09.8.

- 09.5 usability: full-width session and library views, immediate search results with collapsible filters, larger set/reps/load controls, collapsed measurement/unit settings, optional session naming, explicit start/continue, repeat history as a blank new session, save history as a named reusable routine. Added machine-assisted pull-up to the offline catalog.
- Routine generator uses approximate time, focus muscle, equipment, level, objective and manual exclusions; review before saving. JSON paste import is reviewable. Clinical restrictions and medical records remain deferred to 09.7–09.8.

- Build 09.5 follow-up: normalized pull-up/chin-up/push-up search variants; generator uses a curated movement pool with balanced muscle-group selection when no focus is selected. Routine targets remain sets and optional reps; richer progression and physical-profile integration are later stages. Cache revision 09.5.1.

## 09.6 — Progress and gamification
- Individual exercise profiles, progress graphs, personal records, user-defined goals and missions.
- Three tracks: overall experience, per-exercise mastery, personal missions.
- Proposed phases: Calibration (comfortable baseline), Foundation (controlled consistent movement), Development (reps/resistance/duration), Advancement (personal milestones), Mastery (user-defined goal achieved).
- Research exercise-specific progression and completion criteria before implementation; no universal strength threshold. Use repeatable performance and controlled technique, adaptable to ability and restrictions. Reward consistency, skill, recovery and appropriate improvements; no incentives to train through pain or force load increases.
- Relevant reference: ACSM 2026 resistance training guidance; older ACSM progression guidance as context. Verify precise evidence and citation before encoding recommendations.

- Implementation: cumulative XP from distinct training dates (10), each strength/endurance/mobility category per date (5), comparable new logged records (5 max/day), confirmed missions (10 max/confirmation day). Level thresholds 100, 125, 150 and so on. Individual phases use 1/2/4/8 distinct training dates plus a self-confirmed mission for Mastery; these are game milestones, not clinical readiness standards. Baseline/latest/best logged graphs normalize lb/kg and mi/km/m; actual set context is retained. Mission evidence uses same exercise ID and explicit assistance, never treats blank as zero. No points for drafts or plans. Edits/deletions recalculate XP. Scoring provisional; no physical prescriptions encoded. Existing records and local schema key preserved.

## 09.7 — Physical profile and recovery
- Optional body weight, measurements, front/back muscle/body map showing logged training and self-reported limitations (not diagnosis or measured recovery).
- Record injury/condition history, discomfort, affected body regions, restrictions, recovery notes. Make generator respect explicit restrictions, with user review.
- Distinguish user-reported from clinician-confirmed information.

- Implementation: dated optional body measurements (lb/kg and in/cm), editable history and latest-per-date trends; interactive schematic front/back body map with 7/30/90-day/all filters and separate primary/secondary set involvement and reported concern outlines; region-specific conditions and recovery observations (discomfort, energy, sleep, notes), self-reported vs user-reported clinician confirmation, active/monitoring/resolved conditions. Explicit active exclusions by exercise, muscle, equipment or category filter generated routines; existing routines display a conflict warning on start. No inferred diagnoses, recovery status, injury-safe claims or XP for physical measurements/discomfort. Personal data remains local and unencrypted; existing records/backups retained. Phone testing pending.

## 09.8 — AI and portable records
- No paid AI API required initially: copyable standardized prompt, versioned structured exchange format, paste or file import, validation, duplicate detection, preview and approval before committing. Support workouts, routines, health observations and profile records.
- Readable TXT/Markdown for AI, CSV for analysis, PDF reports for doctors/trainers, JSON for structured exchange/backups. Investigate HL7 FHIR (https://hl7.org/fhir/) as future interoperability, not promised compliance.
- Medical document import/archive only after storage security design; preserve source/provenance, distinguish original records from AI interpretation. Never put personal medical, diary or financial data in public GitHub. Sharing explicitly voluntary.
- Direct AI integration and stronger medical record security remain unresolved.

- Implementation: local AI & health reports hub, copyable schema prompt, JSON paste/file import with per-record validation, duplicate checks, selectable review and explicit append approval; supports completed workouts, routines, measurements, recovery observations and self-reported conditions. Imported records carry AI-assisted/user-reviewed provenance. Selective date/section reports with notes opt-in, TXT/CSV/read-only JSON and browser Print/Save as PDF. Diary text requires explicit selection and notes opt-in; financial data never included. Full backup remains separate. No network AI calls, clinical confirmation imports, medical document storage, FHIR compliance or encrypted health vault. Duplicate checks are content-based, not fuzzy or unit-equivalent. Phone testing pending.

## 10.0 — Visual identity refresh
- Redesign the LifeOS logo and app icon; explore a more distinctive cyberpunk/retro-futurist identity.
- Review typography and try alternative font combinations for headings, numerical instrumentation and readable body text.
- Keep neon lighting, section color identities, legibility and mobile performance. Review concepts with the user before replacing the current branding.
- Schedule this as a separate design pass when ready; do not disrupt the approved 09.3–09.8 feature sequence.

### Welcome screen / entry portal
- Change the welcome background to near-black or pure black for strong contrast; keep the rest of the app's section themes intact.
- Retain the circular entry portal and its slow, deliberate illumination animation. Increase neon brightness, bloom and contrast as the ring fills, with a compelling fully illuminated ready-to-enter state.
- Animate the central daily planetary glyph/symbol so it gradually fills with light and glows vividly alongside the ring. Preserve the existing daily symbolic theme logic.
- Separate decorative animation from actual loading readiness; avoid misleading progress or unnecessarily blocking entry. Respect reduced-motion settings.
- Review the finished effect on a phone during the future visual identity refresh.

### Build 10 palette exploration — Cybernetic selected
- Preserve all six explored cyberpunk palettes for possible future use. Cybernetic is the selected working palette for Build 10. Circular logo concept 1 approved; Financial neon violet, Health ice blue (teal Diary retained), Goals crimson.
- Previous leading candidate, retained for future exploration: **Digital Dreams** — Ultraviolet #7950FF, Neon Coral #FF507A, Mint #00FFAA. User likes all three together.
- Strong alternatives: **Night City** — Hot Pink #FF007F, Electric Blue #008CFF, Neon Yellow #F5FF00; **Cybernetic** — Crimson #FF1744, Ice Blue #45E8FF, Neon Violet #A500FF; **Synthetic Luxury** — Royal Purple #A855F7, Turquoise #00FFD1, Solar Gold #FFBF00 (particularly the retention of purple).
- Also retain **Reactor Core** — Electric Orange #FF6900, Plasma Blue #0066FF, Radioactive Green #39FF14; **Technomancer** — Amethyst #BF40FF, Electric Teal #00FFD5, Burning Amber #FF9500.
- Explicit favorite individual colors: Hot Pink, Neon Yellow, Electric Blue, Neon Violet, Solar Gold, Crimson, Ice Blue, Radioactive Green, Electric Orange; all three Digital Dreams colors. Purple remains an important preference.
- Original three-pillar proposal for comparison: Neon Magenta #E040FB, Electric Cyan #00E5FF, Acid Green #76FF03.
- Explore mixing favorites, alternate themes, submodule accents, daily portal colors, or meaningful status/achievement accents in a later design discussion; these are possibilities, not committed assignments. Keep a coherent near-black base, strong contrast and readable text. User approved circular logo concept 1 and requested Build 10 theme changes while preserving the existing theme.

- **Selected working palette:** Cybernetic — Crimson #FF1744, Ice Blue #45E8FF, Neon Violet #A500FF. Other palettes and individual favorites remain available for future uses.

### Consistent identity across module transitions
- Maintain a recognizable LifeOS logo, wordmark, header layout, typography and overall design language across all modules. The operating system should feel unified while environments change color.
- Command Center button/bar should inherit the active module's accent color, glow and transition animation; preserve its size, location and behavior.
- Explore a full-spectrum logo containing the three primary pillar colors in the neutral/home environment. On entering a module, illuminate or isolate its corresponding color while retaining the same logo silhouette and LifeOS lettering. Health sub-environments can use their established teal (Diary) and cyan/blue (Exercise) variants.
- Build 10 implementation: use the approved circular three-blade artwork cropped from the selected image; adapt to raster app icons (192, 512 and maskable), full-spectrum on home/welcome and selectively illuminated variants in module headers. Preserve wordmark, positions and controls. Financial violet #A500FF, Health ice blue #45E8FF with calmer teal Diary, Goals crimson #FF1744. Color-coded dashboard rings and active navigation, Command Center inherits module accent. Near-black portal with decorative 9-second daily ring/glyph illumination; entry is available immediately after initialization, reduced motion skips animation. Body/profile/report and financial logic preserved. No custom font downloads; existing system typography with refined wordmark. Source image crop is palette-optimized for deployment. Phone and installed-icon refresh testing pending.

### Build 10.1 — welcome refinement
- User approved Build 10 appearance; requested a shorter welcome, removal of the decorative graph and a much larger daily magical/planetary glyph that glows at completion.
- Shortened decorative ring illumination from 9 to 3 seconds; removed portal graph and numeric percentage, enlarged central glyph, added gentle completion ignition. Entry remains available immediately; reduced motion skips animation. Daily symbols, colors, focus messages, logo, module themes, data and dashboard graphs are unchanged. Phone testing pending.

### Build 10.2 — installed Android welcome compatibility
- User reports welcome animation visible in Safari but missing in the installed Android Chrome app. Exact cause not verified on device. Reduced-motion preference and resumed app sessions can explain absence; background startup can also advance a wall-clock animation before the first visible frame.
- Count visible animation frames only, pausing while hidden and capping frame deltas to avoid skipping the visual reveal after launch delays. Retain the three-second animation and immediate entry. App Access offers Follow system settings / Always animate welcome / No animation, a reduced-motion diagnostic, and Replay welcome screen. The explicit preference is stored separately from the LifeOS database; default continues to respect accessibility settings. No automatic interruption of a resumed session. Existing features, data and colors unchanged. User confirmed Android reduced animations was the cause of the skipped welcome; otherwise pleased with Build 10 appearance.

### Build 10.3 — installed app icon refresh / final Build 10 patch
- User approved the visual identity and requested the remaining home-screen and launch icon refresh before moving to Build 11.
- Point manifest icons, browser icon, touch icon and in-app full-color emblem to new versioned Cybernetic PNG URLs, preserving the existing approved artwork, maskable asset, manifest URL, app ID, start URL, scope and storage keys. Keep legacy icon URLs available for old cached shells. Manifest fetch revalidates online with cached offline fallback; service worker cache is 10.3.0.
- Chrome 144+ treats unchanged manifest icon URLs as unchanged even when bytes differ; changing URLs triggers recognition of the icon update. Significant identity changes may require user approval in Chrome's app update menu. Reference: https://developer.chrome.com/blog/improvements-to-web-app-updates
- Code and repository icon wiring verified; Android launcher/splash refresh remains controlled by Chrome/Android and requires phone confirmation. No uninstall, storage clearing, or data migration needed for this patch.

### Build 10.3 — high-resolution Cybernetic branding refresh
- User requested restored high-resolution artwork throughout the app and repository. Store a 4096×4096 palette-optimized PNG master and separate existing vector tracing under assets/brand. Use optimized 768px welcome/header art, 192/512px install icons, padded maskable icon and matching violet/ice/crimson variants. Update legacy icon aliases and versioned manifest URLs; keep app identity, storage and features unchanged. Cache version 10.3.2. Full-color original restoration also retained in Drive; installed icon rendering depends on browser/OS refresh.

### Build 10.4 — isolated pillar illumination
- User reported overlapping red and violet highlights in the header emblem. Preserve the restored full-color welcome, Command Center and installed icons. For Financial illuminate only the violet blade and corresponding outer ring segment; Health only ice-blue; Goals only crimson. The central core follows the active pillar and both inactive blades remain visible in dim neutral grayscale. Preload the three PNG variants and use a matching non-interpolated header-logo glow to avoid transient mixed colors. Retain other theme transitions, app identity and all data/logic. Cache version 10.4.0.

### Build 10.4.1 — restored animated blade illumination
- User clarified that the header must preserve its original individual blade colors and the animated fading effect rather than swap recolored static images. Use the same full-color HD PNG throughout, as a dimmed base and three precisely clipped image layers in an inline SVG. Animate layer opacity independently; only the active blade remains at original full brightness, while the other blades, ring and center retain their native colors at 23% opacity. Home restores all colors. Fade the previous blade out before the next brightens on direct module switches. Respect system reduced-motion settings. Preserve all other app behavior and branding; display Build 10.4, cache revision 10.4.1. Local Chromium component preview verified; device confirmation pending.

## Build 11 — Universal movement and adaptive sessions
- Owner requested incremental implementation. [BUILD_11_ROADMAP.md](BUILD_11_ROADMAP.md) defines ten small releases, 11.1–11.10, with completion gates. Planning complete; 11.1 foundation implemented. Next: 11.3 after 11.2 review.
- Owner requested a broad exercise bank including Baduanjin, Tai Chi, martial arts and body-based movements, integrated into filters and generated sessions with pain/physical issue awareness. See [BUILD_11_PLAN.md](BUILD_11_PLAN.md) for proposed implementation phases, source strategy and safety gates. Owner approved overall direction with the explicit condition that basic weightlifting, routine creation/use and progress tracking remain simple; advanced movement/recovery tools sit in separate sections or progressive disclosure. 11.1 implemented; subsequent stages pending.

## Release discipline
- Keep Financial functionality and combined history intact; fix bugs separately as testing warrants.
- Preserve local data, rolling budget balances, ledger history, backups and existing health records. No silent data loss or reset. Test migrations and financial regression before release. Avoid public personal data and credentials.
- Bump app and service worker version only on actual releases; verify on repository and phone. Update roadmap status and decisions at each build. If scope changes, record the decision here rather than silently skipping a stage.

### 11.1 — Movement database foundation
- Preserve all 889 legacy entries (actual inventory corrects earlier 888 count). Add five source-linked pilot movements in movements.js, schema 1, stable IDs, source/provenance, alias search and existing manual logging. No pilot movement is eligible for generated sessions; no clinical review claimed. No new required screens, generator or financial changes. Cache 11.1.0. Model-level smoke checks passed; actual browser/phone and offline update tests pending. See MOVEMENT_CATALOG.md and BUILD_11_ROADMAP.md.

## Financial follow-up — expense tracking vs funded budgets (approved for 11.2, 2026-11-28)
- Owner raised the distinction between spending categories (e.g. groceries, gasoline) and budgets that intentionally reserve money. Wants to record actual spending without necessarily prefunding a category.
- Current implementation already permits recording an expense by category from Unallocated Funds and reports all-time category totals. Proposed UX: make ordinary expense entry simple (amount, category, account/date), make optional funding-source selection clear, and show actual category spending by selected period (day/week/month/custom), independently of budget targets. Keep optional budgets/reserves and recurring bill obligations distinct; a category may coexist with an optional funded envelope without double counting expenses.
- Important open design issue: the recommendation engine currently sends surplus to the configured savings/holding destination after required and optional targets; a tracking-only expense needs accessible unallocated cash. Consider a user-configurable operating/spending cash buffer before surplus allocation; preserve manual review and required funding. Do not assume existing grocery/fuel envelopes should be deleted or funded amounts reclassified. Any conversion must explicitly dispose of remaining balances, preserve all ledger IDs/history, and be reviewed by owner.
- Owner approved including this improvement in Build 11.2 alongside Qigong and Tai Chi. 11.2 Financial tracking UI implemented; existing balances and storage unchanged. See BUILD_11_ROADMAP.md for scope and tests.

## 11.2 — Night City system alert palette (owner-approved scope addition)
Owner requests error and warning messages use the saved Night City palette, with a strong preference for yellow warnings/errors and discretion to assign hot pink where appropriate. Proposed semantic mapping for implementation: Neon Yellow #F5FF00 for warnings, recoverable validation errors, insufficient funds, and actions requiring attention; Hot Pink #FF007F for blocking failures (save/import/restore failures, rejected operations), and explicit destructive-action warnings; Electric Blue #008CFF for neutral information or system/update status, not errors. Reserve these semantic colors for notifications rather than recolor the Financial/Health/Goals identities; Cybernetic remains the primary theme. Success messages retain existing success treatment or neutral text. Use dark backgrounds with readable high-contrast text, restrained glow/borders, severity icon and explicit label/message (never color alone). For electric blue and hot pink use lighter foreground text where required for contrast; keep exact palette accents on borders/icons. Respect reduced motion. Audit toast(msg) and its callers, inline validation, notices, AI import status, funding/restriction warnings, and app update messages; classify by actual outcome, not string matching alone. Avoid styling all notices as errors. Preserve native form validation and existing message content/behavior, safety gates and ledger logic. No new alert severity should imply clinical diagnosis or hide a blocking warning. Test across all three pillars and phone layout, including error, warning, info and success examples. Implement with 11.2; no code change in this documentation checkpoint.

## 11.2 implementation checkpoint — 2026-11-28
- Application version 11.2; cache 11.2.0; local database schema remains 2. 950 built-in exercises = 889 unchanged legacy + five 11.1 entries + 56 new records (52 distinct traditional components, four complete/reference forms). Baduanjin: eight core movements plus opening/closing, 10 ordered steps; simplified Tai Chi: 23 distinct postures, 24 steps (Single Whip repeated); Liu Zi Jue: six sounds and a sequence; Wu Qin Xi: ten animal movements, opening/closing and transition, 16 ordered steps with repeated transition. All new entries source-linked, not clinically reviewed and explicitly excluded from automatic generation. Ordered form list and source links on exercise detail; discipline filter is collapsible, aliases searchable. Forms can be logged as a timed activity; UI advises not to double-log components and whole form. Automated time-deduplication and richer routine timing remain 11.6. Further styles, including Yi Jin Jing, can be sourced in future batches. No therapeutic claims or prescribed doses.
- Financial: ordinary expenses use Unallocated Funds by default; reserved funds and tax/extra detail controls are expandable, existing bill workflow retained. Actual category totals for today, Monday-start week, month, year, all time or custom date range; each expense counted once, allocation/transfer excluded. Existing cash floor is now labeled everyday spending/minimum unallocated cash; no value, distribution algorithm or existing funded envelope changed. Existing confirmation below cash floor retained. Further automatic buffer policy or envelope conversion requires explicit owner decision. No migration.
- Night City: yellow #F5FF00 for correctable errors/attention, pink #FF007F for storage/restore and update failures and destructive-button accents, blue #008CFF for informational notices, neutral/teal success. Semantic toast labels and status roles, dark backgrounds; inline allocation/transfer, profile restrictions, invalid AI import and PWA notices styled. Native browser validation/confirm dialogs remain system-controlled and are not redesigned. Cybernetic pillar colors, header animation and manifest unchanged.
- 24 grouped model-level regression checks executed on actual extracted app code using stub document/storage: syntax, catalog IDs and validation, aliases/discipline, form order/references, legacy search/generator parity, strength and timed logging, routine reuse, backup roundtrip, child restrictions, direct/funded/bill spending and six period choices, invalid dates, insufficient funds, bill progression, recommendation and ledger parity, UI markup, semantic alert styles and offline asset/cache checks. Reproducible tests/build-11.2-smoke.cjs; 11.1 script pinned to its historical release. No real browser click-through, actual PWA install or device visual validation performed. Next: owner test/review 11.2, then 11.3 expanded disciplines; separate follow-up if required.

## 11.2.1 — Android launch icon optimization (2026-11-28)
Owner confirmed pixelation occurs on native Android splash before custom welcome. Icon-only patch: regenerated from existing full-color HD master; new versioned 192/512/1024 standard PNGs and 512/1024 maskable PNGs, archived 2048 JPG working master. Existing manifest identity, old asset paths, in-app artwork, application JavaScript and data schema 2 preserved. Manifest icon URLs, favicon/touch references and offline cache updated to 11.2.1. Image dimension/integrity and script identity checks passed in preparation; native Android splash and installed-package refresh remain unverified. Chrome may update its installed icon independently of the web shell. Do not uninstall or clear storage; export full JSON backup before any potentially destructive action. Next main stage remains 11.3.

## 11.3 — Expanded disciplines (2026-11-28)
- Owner elected to defer the unresolved native Android splash issue and continue the exercise roadmap. Preserve the 11.2.1 icon assets and manifest; no further icon work this release.
- 58 new records; 1,008 built-in entries total (950 previous records unchanged). Martial arts 9 (Goju Ryu stances and non-contact boxing footwork/shadowboxing), Yoga 12, Pilates 10, Functional movement 8, Balance 3, Mobility 5, Physiotherapy 9, Recovery 2. This is an initial reviewed source-linked batch, not exhaustive coverage or a clinical review. No contact/sparring, prescribed doses or copied instruction/media. Unknown demands remain unassessed; every new record generatorEligible:false and clinicalReview:not-reviewed. Physiotherapy entries identify clinician-directed use; Pilates intermediate; unfamiliar martial movements instructor-guided. Details in MOVEMENT_CATALOG.md.
- Existing discipline filter, aliases, source detail, manual strength/cardio/timed logging and routines use the shared catalog. No new required screens or automatic recommendations. New logging uses existing category-derived modes; more precise metrics and timed routines remain 11.6. No diagnosis or injury-specific exercise advice.
- 32 grouped model checks executed using actual extracted app scripts and stub DOM/storage; all passed. Catalog integrity, 950 prior entries identical, eight group counts, aliases, generator parity, manual mixed routines and logging, backup roundtrip, forms/restrictions, financial balances and spending, alerts, script identity and service-worker syntax/cache. Reproducible tests/build-11.3-smoke.cjs. Browser click-through, offline install and Android device validation not performed. App scripts unchanged, database schema 2, cache 11.3.0; manifest and icons retained. Next 11.4 after owner review.

## Owner-approved exercise reference system (2026-11-28)
Every exercise should eventually have a matched YouTube demonstration and front/back body-area diagram. See [EXERCISE_REFERENCE_PLAN.md](EXERCISE_REFERENCE_PLAN.md) for detailed 11.4 interface, 11.5 schema/filters and incremental coverage requirements. Keep quick lifting/routine logging unchanged, source-linked references optional, muscle targets separate from involved regions, and search-only fallbacks explicitly labeled; no false verified links or therapeutic claims. No app change yet. Native splash remains deferred. Next: implement 11.4.

## 11.6 — Owner-approved borderless input design (2026-11-29)
Owner explicitly confirmed: buttons/action controls retain their existing boxed neon appearance; individual input fields must have no enclosing boundaries (no top, side or rounded outline borders), with a clearly visible bright neon horizontal divider between each field/row. Apply consistently to Financial, Health and Goals, including text/number inputs, selects, date fields, textareas and allocation/workout input rows. Percentage action buttons remain boxed. Keep current layout, pillar-specific accent colors and semantic warning/error/info colors; section containers, status notices and navigation/action buttons are not targets of the border removal. Use a distinct accessible focused underline and appropriate tap targets, labels, contrast, keyboard behavior and invalid-field indicators; preserve native controls as needed. Avoid unnecessary nested boxes and excessive glow. Verify mobile and desktop input layouts, including multi-column fields, validation, allocation and workout editing. Styling only; no accounting, health logic, storage/schema or workflow changes from this decision. Implement with 11.6 alongside universal recording; not a released feature. No screenshot or personal financial figures copied into public repository.

## 11.4 — Interface organization (2026-11-29)
Implemented first scoped 11.4 release: Start/Resume workout, My Routines, Exercise Library, Progress & records, History at top; advanced generator, missions, physical profile/recovery and AI tools in expandable section. Exercise detail accessible from library, routine builder, active workout and progress; metadata and restriction notice, context-aware Add, origin-aware Back, retained search/page, optional progress/history (expanded from progress). Quick Add remains unchanged. 30 grouped stub-DOM/model tests passed (24 regression + 6 navigation groups); real browser/mobile and offline install not tested. Catalog, manifest, storage schema and financial logic unchanged. Next 11.4.1 dynamic body diagrams; 11.4.2 YouTube reference panels; 11.5 advanced filters and verified video batches. 11.4 overall reference scope not complete yet. 11.6 borderless neon-divider input rule retained. Native splash deferred.

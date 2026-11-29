# LifeOS visual design system — Guided Neon Simplicity

Owner direction recorded 2026-11-29. Permanent product design standard; 11.6.2 is the first implementation pass. This is an approved direction and proposed implementation detail, not a claim of released code. The owner liked the 11.6.1 open-form appearance on their device and requested stronger differentiation, color, focus and responsive motion.

## Design intent

Native skeleton, cyberpunk nervous system. Preserve familiar platform-native input behavior while making information hierarchy unmistakable. Simplicity means explaining complex tasks in the simplest understandable way, not stripping away personality or hiding essential information. Use visual cues and satisfying, purposeful feedback to help people naturally move from one relevant action to the next. Reward actual accomplishment, not compulsive app use.

Never revert to repeated nested glowing rectangles around data entry. Inputs remain open, with clear neon underlines/dividers; action buttons keep recognizable boundaries. Preserve platform keyboard, select, date picker, checkbox and other native behavior. Reserve enclosing panels for meaningful information groups, actual actions and notices.

## 1. Attention hierarchy

| Tier | Role | Visual treatment |
|---|---|---|
| 1 | Primary next action (save, start, finish, record) | Strongest local contrast; clear verb, optional icon, bright pillar-accent border, restrained glow and tactile press response. One dominant action per local task, not every button. |
| 2 | Active step, selected item, focused field or expanded section | Brighter label, illuminated underline/divider, modest local accent. Active state indicated by text/shape as well as color. |
| 3 | Secondary actions (add set, edit, view history) | Boxed but quieter; lighter weight, less fill/glow; still accessible. |
| 4 | Expandable/optional information | Open rows, clear label and large chevron; visibly distinct from buttons; state and optionality explicit. |
| 5 | Passive metadata and supporting copy | Readable subdued text, clear spacing and grouping; no competing effects. |

Destructive actions remain explicit, separately positioned and use semantic styling; never visually suggest a destructive action is the primary next step. Do not hide critical cautions or required fields in optional sections.

## 2. Color and future themes

Retain Cybernetic identity: Financial violet #A500FF, Health ice #45E8FF, Goals crimson #FF1744; Diary retains its calm teal treatment. Retain original multicolor emblem, blade illumination and animation. Use near-black surfaces, readable light text, purposeful accent glow. Pillar color communicates location and focus, not severity. Night City semantic palette: yellow #F5FF00 for warning/recoverable validation and required attention, hot pink #FF007F for blocking failures/destructive warnings, electric blue #008CFF for informational notices, teal for successful completion. Always pair severity with explicit text/icon and ensure contrast; use lighter text when saturated accent is insufficient. 11.7 must audit and unify alerts across every module; 11.6.2 should not introduce conflicting colors.

Proposed shared CSS tokens: --surface, --text, --text-muted, --identity, --identity-bright, --field-divider, --focus-ring, --action-primary, --action-secondary, --glow-strength, --motion-fast, --motion-standard, --nc-warning, --nc-error, --nc-info, --success. Reuse existing tokens where practical rather than duplicate. Make themes swappable without changing semantics or behavior. Alternative cyberpunk palettes remain a future option, not scope for this release; no final names or palettes approved.

## 3. Fields, navigation and section rhythm

- No enclosing field outline or form-panel box; bright underline/row separator, label above or alongside where appropriate, obvious units and examples. Preserve native widgets and focus visibility.
- Active field: brighter underline and label, short local glow transition; inactive fields remain legible. Invalid state: clear reason and fix, not color alone. Do not suppress native validation.
- Section headings use stronger typographic contrast, accent dividers and optional meaningful icons. Group related questions; avoid ornamental line noise and repeated labels.
- Collapsers use aligned title, optional summary of contents and a visible chevron; rotate on expansion, reveal smoothly if feasible without jumping or hiding focus. Keep frequently used paths open/simple by default; do not force extra taps to log basic exercise or money.
- Distinguish primary save/finish/add exercise from secondary add set, edits, export and navigation. Do not change actual submit rules, add compulsory steps or auto-submit when fields change.

## 4. Motion and feedback

Motion must communicate cause and effect. Proposed starting timings: press/focus 100–160 ms, reveal 180–240 ms, completion accent 250–450 ms. Tune after real mobile review, not rigid requirements. Use transform/opacity where feasible; avoid layout-thrashing and perpetual glow/pulse on ordinary controls. One short highlight may draw attention to a relevant newly available action, never a continuous nag.

On valid completion, show an immediate, honest confirmation: saved/recorded/completed only after persistence succeeds. Use subtle pulse/light sweep, text confirmation and existing optional haptics where appropriate. Failure must not celebrate; if saved only in memory, clearly say so. Do not imply money was transferred, fitness readiness established, or medical benefit achieved. Keep reduced-motion behavior: no nonessential animation, immediate state changes and all textual feedback retained. No flashing, autoplay sound, attention traps, variable rewards, streak punishment, deceptive urgency, or pressure to train through pain. The user should feel encouraged and in control.

## 5. Module examples

| Module | Flow and personality |
|---|---|
| Financial | Violet; amount, source/account, date, optional allocations, explicit record action. Show totals and validation separately from editable fields. Completion confirms actual ledger save only. |
| Exercise | Ice; exercise heading, active set/entry, relevant measures, quieter add set, prominent add exercise and finish/save at correct context. Clear optional measurements and notes; keep routine/history paths intact. |
| Diary | Calm teal; generous quiet writing space, optional mood, unobtrusive save feedback. No score or pressure to disclose. |
| Goals | Crimson; clear current goal/project, next meaningful step, optional details and completion feedback. Crimson pillar identity is not itself an error. |
| Command Center | Existing dials and pillars retain their identity; prioritize actual next tasks and meaningful progress, not a wall of competing highlights. |

## 6. Build 11.6.2 scope and sequence

1. Inspect current main, actual 11.6.1 CSS/DOM and existing event handlers; inventory components and existing animations.
2. Establish shared token roles and action hierarchy, then apply consistently to Financial, Health (Exercise and Diary), Goals, and relevant dialogs. Keep existing data-only cards and open-form baseline.
3. Implement focus-within styling, accessible collapsers, meaningful active states and restrained interaction motion. Reuse existing handlers rather than add duplicate listeners. Add truthful save/completion response using existing persistence outcome and Night City roles; comprehensive alert audit remains 11.7.
4. Test component styles and workflows with synthetic data; take real rendered phone-width and desktop screenshots where possible. Compare against 11.6.1 for layout, clear hierarchy and visual regressions. Verify reduced motion, focus, touch, text contrast, no accidental actions, long labels, mobile keyboard behavior and offline/update path. Source-only assertions are not visual proof.
5. If feasible in the same stage, continue one small independently tested exercise content batch per EXERCISE_CONTENT_QUEUE.md; keep it separate from visual code and report real coverage only.
6. Bump app/cache version for actual release, preserve local keys/schema/ledger/history/manifest and original logo. Update CHANGELOG, AI_HANDOFF, roadmap and record exact deployment. Review on owner device before advancing to 11.7.

## Acceptance checklist

- Input fields are unmistakably not buttons; forms are not surrounded by nested boxes.
- Primary, secondary, expandable, passive, selected and destructive states are immediately distinguishable without relying solely on color.
- Eye is drawn to the appropriate next action, with no distracting competing glow or pulsing.
- Native controls, touch targets (aim for at least 44 CSS px), visible keyboard focus, accessible labels/status, contrast and reduced motion are preserved.
- Success feedback matches actual outcome; validation and errors remain readable and actionable.
- Financial, exercise, diary and goals workflows, history/drafts, backup and safety gates remain intact.
- Owner review of real device visuals is the final design approval; report missing tests honestly.

This specification governs future UI work beyond 11.6.2. Individual timing, exact intensity and layouts are implementation starting points subject to owner review. Do not claim the system is implemented until code and tests are committed.


## 11.6.2 first implementation checkpoint
11.6.2 first Guided Neon Simplicity pass: brighter primary actions, quieter boxed secondary actions, explicit selected navigation, active-field label/underline illumination, accent heading bars, collapsible reveal and chevron motion, new-entry highlight, contextual exercise guidance with primary action shifting from Add exercise to Finish & save after recorded entries, routine action differentiation, brief success animation only when storageOK and success severity. Existing open forms, native controls, pillar identities, logo, state schema and business logic retained; respects prefers-reduced-motion. No new theme selector or comprehensive 11.7 alert audit. Content: source-reviewed Romanian deadlift and seated leg curl instructions from ACE, seated leg curl NASM indexed direct match; RDL video withheld due inconsistent description. 12 instruction records, 8 indexed direct matches, 1,000 search-only, 997 catalog-derived anatomical maps; no playback or independent map review. Leg extensions and standing calf raises remain queued. 73 grouped model/source checks passed, including persistence feedback, invalid/incomplete guidance and reference integrity. No actual browser-rendered or phone screenshots, touch/keyboard/contrast or installed offline test in this checkpoint; owner review required.


## Owner direction — visual intelligence and optional guidance
11.11 Visual Intelligence first pass: six selectable color palettes via top Theme button; original Cybernetic default, appearance preference separate device-local key; preserve emblem, daily welcome and semantic alerts. Shared identity tokens and selected instrument/health/budget accents, not a complete recoloring of every legacy illustration. Seven-day actual income/expense chart with expandable daily values, training rhythm (no streak penalties), project mission completion and proportional category spending bars. Existing finance, health, goals, data/schema, references and manual workflows unchanged. 144 grouped model/source checks passed. Rollback backup/pre-visual-intelligence-11.10.4 at 397c7859915b3be3556f0a6a594c6dc940f93ebd. Browser review passed. Owner direction: future optional top question-mark contextual guidance, toggle on/off, no forced onboarding; deferred until visual refinement. No tutorial implemented.
Theme selection must remain cosmetic, user-controlled, immediately reversible, and never recolor medical anatomy or semantic alerts indiscriminately. Future tutorial: top question mark, toggle contextual guidance on/off at any time; no forced walkthrough or sample data in actual records.


## Central settings and Health navigation
11.11.1: owner approved visual intelligence; Exercise first in Health, Diary secondary (smaller tab, shorter intro, writing/history retained). Top Settings gear replaces Theme and opens centralized expandable Appearance, Targets & preferences, Motion, App access & updates, Data & backups. Removed duplicate Settings tabs; old Financial settings shortcuts route to central preferences, reserve preference moved there. Quick Log Exercise replaces dashboard Backup, directly opens new workout or resumes unchanged existing draft; manual logging remains optional and independent of generation gates. Backup still in Settings. Unified preferences form uses existing settings/storage and validation, no schema or calculation changes. 152 grouped model/source checks passed. Backup branch backup/pre-central-settings-11.11 at 33c23f28807474278ecc8019590f28b4d4941056. Browser review passed.


11.11.1 browser acceptance: exact candidate 60e3a60ac77b139dce0dad4bb8a107dea1f24fcc routed into isolated Chrome on authorized desktop with unchanged production assets and service workers blocked. Exercise-first tab and secondary Diary writing/save verified. Quick Log Exercise creates empty draft and resumes existing draft byte-for-byte after logging a set. Central Settings verified palette changes, income/exercise/savings/haptics preferences save, welcome animation setting persistence, downloaded synthetic JSON backup contains existing workout, no duplicate module Settings tabs, old App Access opens correct group. Reload persistence, 412px and 320px viewport without horizontal overflow, zero JavaScript exceptions. Screenshot reviewed. 152 grouped model/source checks passed. No personal records accessed or changed. Actual Android and installed update path pending. Backup branch retained. 11.11 deployed successfully (run 46304558600).


## 11.11.2 checkpoint
11.11.2 — Game Feel first visual pass: CSS-only instrument accents, section markers, tactile quick actions, segmented budget/mission/XP progress tracks, active exercise-set focus, calmer diary writing, and expanded settings emphasis. Existing six themes, open inputs, semantic status labels, data schema 2, local keys, ledger and workout logic unchanged. Release labels and service-worker cache bumped to 11.11.2; stale command center 10.3 label corrected. 152 existing model/source regression checks passed on candidate; full rendered visual review, Chrome interaction, Android and deployment verification pending. No video verification or tutorial changes. Next: visually review each module with synthetic data and refine individually.


## 11.11.3 checkpoint
11.11.3 — Owner approved home appearance except Daily amounts; financial clarity pass. Daily amounts now a compact date/income/expense table in the existing disclosure. Funding forecast highlights estimated daily gross, organizes existing metrics in a compact grid, moves assumptions into disclosure, removes duplicate backup shortcut. Life Bank explanatory paragraph removed; existing buttons and totals retained. Budget balances and spending separated into labeled columns; monthly category breakdown uses existing proportional bars; shortened redundant descriptions while retaining warnings, labels and source attribution. Existing calculation, data, schema, themes and records unchanged. 152 existing model/source checks passed; rendered review and deployment unverified. Next: owner visual feedback and additional copy refinement module by module.


## 11.11.4 checkpoint
11.11.4 — Chromatic Hierarchy (owner approved): compact native expandable information controls now use a contrasting accent independent of the surrounding module/box color. Six theme-specific Financial/Health/Goals disclosure accent combinations, muted tertiary accent for nested details, 16px purpose-specific line icons (chart, forecast, wallet, filters, measurements, notes, history, anatomy, video, reference, settings), thin dividers rather than boxed optional detail controls, consistent chevron and subtle open/hover/focus treatment. Native details/summary behavior, minimum 44px touch target, reduced motion and semantic warning/error colors retained. Existing action buttons, input fields, actual calculations, private records, storage keys/schema 2, reference data and logo unchanged. No video research. Candidate Chrome review in isolated synthetic context: all six theme switches and Daily amounts/Settings targets disclosure, Financial forecast and Exercise advanced disclosure opened/closed correctly; inspected 412px screenshots, 320px and 1440px exercise viewport checks; no horizontal overflow or JS page exceptions. Actual installed Android, exhaustive per-panel/theme review, keyboard/contrast audit and deployed offline/update verification pending. Next: owner visual feedback on contrast and further module-specific refinements.

11.11.4 regression suite: 158 grouped model/source checks passed (including six new disclosure checks).


## 11.11.5 checkpoint
11.11.5 — Neon hierarchy finishing pass (owner explicitly approved after 28-screen visual audit). Permanent rule: financial shell remains pillar-themed; stable semantic money colors across all six themes are neon green #39FF88 available/unallocated, electric cyan #00E5FF reserved/savings, vivid magenta #E04BFF recorded income/incoming and labeled gross targets, hot rose #FF4D85 actual spending/outgoing, white #F7F4FC neutral cash/net worth/transfer totals. Strong saturation, not pastel; labels remain explicit and Night City warnings/errors retain their independent colors. Existing disclosure accents and pillar colors retained. Key information and headings carry visual weight; subordinate controls are compact, not large buttons, with borders secondary to clarity and minimum 44px touch areas. Advanced training/recovery is now a compact icon/navigation list; Suggest distribution is secondary to Save, recommendation stays reviewable; Add bank account is a quieter secondary action; lengthy expense-funding explanation is expandable; budget Edit/Move/Pause/Archive rows are compact; exercise names have clear detail chevrons/accessibility labels; redundant Goals note and self-navigation buttons removed without losing contextual note entry; clock stays on one line at narrow width. No finance/ledger, exercise, reference, schema, storage, branding or workflow logic changes; no personal data accessed or uploaded. Browser review: 28 rendered screenshots of candidate across all main screens at 412px, 320px and 1440px layouts (before final home green selector correction); no horizontal overflow or page exceptions. Final candidate interaction tests verified computed financial money colors across all six themes, recommendation review and save hierarchy, expense help, budget edit dialog, advanced generator navigation, exercise reference, Goals contextual note and narrow header; no JS page exceptions. Final 165 grouped model/source checks passed. Actual installed Android, full accessibility/contrast review and deployed offline/update verification pending. Next: owner visual feedback; avoid redesigning approved components. Preserve 11.11.4 compact contrasting expandable information design; no video research unless owner resumes.


## 11.11.6 checkpoint
11.11.6 — Responsive breathing room and edge clearance (owner explicitly requested a visual audit and correction of cramped elements, particularly the top-right clock). Preserve 11.11.5 hierarchy, semantic neon money colors and compact controls; do not solve spacing by making every button larger or adding universal vertical gaps. Use responsive shell gutters (20px normally, 16px at <=350px), safe-area-aware edges, clear header separation with clock/date in a max-content column, 8–12px Settings-to-clock gap, icon-only Settings at <=400px (accessible label retained), stable single-line clock/date, and balanced brand clearance. Floating dock retains compact buttons, adds an understated fade and scroll clearance; last content remains reachable above dock. Increased disclosure icon/label/chevron inset without changing hierarchy, spaced navigation tabs, distinct form groups, budget rows and columns, 2-column utility actions at <=350px (44px targets), allocation rows, exercise library/set headers, and Settings card/dialog internals. No financial or exercise logic, schema, records, palette, branding, or content changes. Visual review: 28 baseline and 28 candidate screenshots across all major modules, including 320px and desktop; no horizontal overflow or JavaScript exceptions. Chrome geometry/interaction test at 13 widths (320,350,360,375,393,400,401,412,430,431,480,768,1440px) verified header spacing, unwrapped clock, dock end clearance, narrow allocation, budget editor, advanced navigation, anatomy disclosure and Settings; no page errors. The header text width assertion accommodates subpixel rounding. 171 grouped source/model regression checks passed. Browser test saved as tests/build-11.11.6-browser.py; run from repo root with Python Playwright and Chrome installed. Uses isolated synthetic records, blocks external requests/service workers, screenshots local only. Actual installed Android, exhaustive accessibility review and live deployment/update remain unverified. Next: owner feedback; preserve the established look and compact hierarchy.

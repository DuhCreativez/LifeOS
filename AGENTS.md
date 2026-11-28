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

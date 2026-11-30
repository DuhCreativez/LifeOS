# LifeOS — Life Organizing System
**Current UI label:** Build 11.11.10.1 · **App cache revision:** 11.11.10.1

LifeOS is a personal, customizable organizer for finances, health and goals. It gives users tools to track and manage what matters to them without prescribing a lifestyle. The app is mobile-first, installable and local-first. Optional tutorial and public-facing positioning are future work; no tagline has been approved.

[Open LifeOS](https://duhcreativez.github.io/LifeOS/)

## Continue development in a new AI session

Start with [AI_HANDOFF.md](AI_HANDOFF.md) (current state and next step), [AGENTS.md](AGENTS.md) (contributor rules), [ROADMAP.md](ROADMAP.md) (approved plans and decisions), and [CHANGELOG.md](CHANGELOG.md) (release history). Inspect current main and deployment before making changes.

Publish these files at the root of a dedicated GitHub Pages repository. Never upload private JSON or CSV backups. Restore your previous LifeOS JSON inside the hosted application. Increment the cache version in sw.js for future releases. Records are local, not cloud synced.


Exercise catalog: https://github.com/yuhonas/free-exercise-db (Unlicense). See LICENSE.exercise-db.md. Metadata bundled locally; no source images included.

Movement catalog foundation: [MOVEMENT_CATALOG.md](MOVEMENT_CATALOG.md). Build 11 stages: [BUILD_11_ROADMAP.md](BUILD_11_ROADMAP.md). Model smoke tests: `node tests/build-11.11.10-smoke.cjs` and `node tests/branding-smoke.cjs` with baseline history available.

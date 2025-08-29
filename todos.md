# TODO.md — CPM Scheduling App (MVP) — End‑to‑End Checklist

> Use this as a living checklist. Tick off each box only when both the code **and** its tests/docs are in place. Keep PRs small and focused.

## Legend
- [ ] = not started
- [~] = in progress
- [x] = done

---

## 0) Pre‑flight & Project Guardrails
- [x] Confirm product goals & strict MVP scope (no resource leveling, no realtime, no mobile).
- [x] Adopt coding standards: TypeScript strict mode, ESLint (typescript-eslint), Prettier.
- [x] Decide monorepo layout and package naming conventions.
- [ ] Define semantic commit rules and PR template (with checklist).
- [ ] Add `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md`, `LICENSE`.
- [ ] Create `.env.example` for all apps and document secrets handling.
- [ ] Define "Definition of Done" (DoD): tests pass, types clean, docs updated, feature toggled, accessible.

**Acceptance (DoD visible):**
- [ ] README has MVP scope and DoD section.
- [x] Lint/type/test commands documented and working.

---

## 1) Monorepo & Tooling Foundation
- [x] Initialize Turborepo + pnpm workspaces.
- [x] Packages: `packages/shared`, `packages/engine`.
- [x] Apps: `apps/api`, `apps/web`, `apps/e2e`.
- [x] Root TypeScript config and shared ESLint/Prettier configs wired to all packages.
- [x] Vitest configured in `packages/engine` with a sample test.
- [x] Express server in `apps/api` with `GET /health` + Supertest test.
- [x] Minimal React app in `apps/web` ("CPM App").

**Acceptance:**
- [x] `pnpm turbo run lint typecheck test` passes across repo.
- [x] `GET /health` returns `{status:"ok"}` and has passing test.
- [~] Playwright can open the web app and assert "CPM App".

---

## 2) Local Dev via Docker Compose
- [x] Compose services: postgres:16, api, web, pgadmin.
- [x] Volumes for Postgres data; healthchecks for db/api.
- [x] Multi-stage Dockerfiles for api & web (dev/prod targets).
- [x] One command to start stack; scripts to tear down & reset db.

**Acceptance:**
- [x] Visiting web URL shows "CPM App" in browser.
- [x] API healthcheck is green and visible via curl.

---

## 3) CI Pipeline (GitHub Actions)
- [x] Workflow runs on PR & main: install, lint, typecheck, test, build.
- [x] Caching: pnpm store and turbo cache.
- [x] Upload Playwright report as artifact and display badge in README.

**Acceptance:**
- [ ] CI green on main.
- [x] Badge displayed in README with link to runs.

---

## 4) Database Schema (Prisma) & Seed
- [ ] Define models: User, Project, Calendar, WBS, Activity, Relationship, Baseline, Version, Cost, ManHour, Audit, Role.
- [ ] Migrations created and applied.
- [ ] Seed: one user, one sample project (Riyadh), calendars, WBS, 3 activities with FS links.
- [ ] Repository layer: CRUD for Project/WBS/Activity/Relationship + unit tests (test db).

**Acceptance:**
- [ ] `prisma migrate` and `prisma db seed` succeed.
- [ ] Repo unit tests pass (create/read/update basics).

---

## 5) Shared Contracts (Zod) & OpenAPI
- [ ] Zod schemas & TS types for Project, Calendar, WBS, Activity, Relationship.
- [ ] Schemas for `ScheduleRunInput` and `ScheduleRunResult`.
- [ ] Validations: relationship type limited to FS/SS/FF; lagDays >= 0.
- [ ] Generate openapi.json via zod-to-openapi at build time.
- [ ] Contract tests to prove invalid payloads are rejected.

**Acceptance:**
- [ ] openapi.json emitted and viewable.
- [ ] Negative payload tests fail as expected; positive pass.

---

## 6) CPM Engine — Graph & Calendar Utils
- [ ] Implement `buildGraph(activities, relationships)`.
- [ ] Implement `isWorkingDay(date, calendar)` and `addWorkingDays(date, days, calendar)`.
- [ ] Calendar supports 5/6/7-day patterns and exceptions (day-level).

**Acceptance:**
- [ ] Vitest cases verify graph nodes/edges.
- [ ] `addWorkingDays` respects weekends and exceptions (fixtures).

---

## 7) CPM Engine — Forward/Backward & Float/Critical
- [ ] Implement `forwardPass`, `backwardPass`.
- [ ] Implement `computeFloatAndCritical` (TF/FF + isCritical).
- [ ] Rules enforced: allow FS/SS/FF only; positive lag; no SF.

**Acceptance:**
- [ ] Golden tests for chain, SS overlap, FF finishing scenarios.
- [ ] Critical path matches expected fixtures.

---

## 8) Engine Integration Facade
- [ ] Implement `runSchedule({ projectStart, activities, relationships, calendars })`.
- [ ] Input validation via Zod; outputs normalized (ISO dates).

**Acceptance:**
- [ ] End-to-end engine test (golden JSON).
- [ ] Negative validation (e.g., negative lag) fails cleanly.

---

## 9) API v1 Routes
- [ ] `POST /projects`, `GET /projects/:id`.
- [ ] `POST /projects/:id/calendars`.
- [ ] `POST /projects/:id/wbs`.
- [ ] `POST /projects/:id/activities`.
- [ ] `POST /projects/:id/relationships`.
- [ ] `POST /projects/:id/schedule/run` (invokes engine).

**Acceptance:**
- [ ] Supertest creates a mini project, adds activities/links, runs schedule, asserts dates/float.

---

## 10) Web Shell & WBS Tree
- [ ] Three-pane layout: WBS (left), Grid (center), Details (right).
- [ ] WBS operations: add child/sibling, indent/outdent, delete, rename.
- [ ] Error boundary + toasts; responsive layout, basic ARIA.

**Acceptance:**
- [ ] Component unit tests for WBS interactions (mock API).
- [ ] Playwright E2E persists WBS operations.

---

## 11) Activity Grid (Excel-like)
- [ ] Virtualized grid with columns: Activity ID, Name, Duration, Calendar, ConstraintType, ConstraintDate.
- [ ] Keyboard nav (arrows, Enter, Tab), inline editing, bulk select + delete.
- [ ] Column resize, sort, filter by WBS context.

**Acceptance:**
- [ ] Unit tests for editors/validators.
- [ ] E2E: add 20 activities, edit durations; data persists; smooth scroll with 1k rows.

---

## 12) Logic Pane (Predecessors/Successors)
- [ ] Bottom pane with Predecessors and Successors tables for selected activity.
- [ ] “Add relationship” modal: typeahead search, relationship type (FS/SS/FF), lag days.
- [ ] Validate: no SF, no negative lag.

**Acceptance:**
- [ ] Unit tests for invalid inputs and UI errors.
- [ ] E2E: create and view both sides of links.

---

## 13) Circular Logic Detection & UX
- [ ] Lightweight cycle detection using engine check during save.
- [ ] Blocking modal shows cycle path; user must fix to proceed.

**Acceptance:**
- [ ] Unit test: crafted cycle detected.
- [ ] E2E: attempt cycle → modal appears; valid network → saves.

---

## 14) Gantt v1 (Planned Only)
- [ ] Virtualized Gantt rows perfectly aligned with grid row heights/order.
- [ ] Two-tier timescale (Month/Week).
- [ ] Today line; critical activities red; non-critical default color.
- [ ] Hover tooltips (ES/EF/TF). Click selects the grid row.

**Acceptance:**
- [ ] DOM alignment tests (row/band bounding boxes).
- [ ] E2E: various durations produce correct bar spans; zoom/scroll stable.

---

## 15) Data Date & Status Rules
- [ ] Project Data Date with vertical line in Gantt.
- [ ] Status derivations: Not Started (0%), In Progress (AS set, no AF), Completed (AF set).
- [ ] Progress form: Actual Start/Finish, % complete, Remaining Duration, with validation.
- [ ] Prevent actuals beyond Data Date; show inline warnings.

**Acceptance:**
- [ ] Unit tests for status transitions & validation.
- [ ] E2E: set Data Date, update progress, visuals update.

---

## 16) Earned Value (PV/EV/AC Basics)
- [ ] Compute PV from baseline + planned cost up to Data Date.
- [ ] EV = PV × Physical % Complete; AC = user input.
- [ ] Show SPI and CPI with safe divide-by-zero handling.

**Acceptance:**
- [ ] Unit tests for EV math fixtures.
- [ ] E2E: enter costs and %; SPI/CPI update with two decimals.

---

## 17) Cost & Man‑Hour Distributions
- [ ] Default uniform distribution over activity duration.
- [ ] Presets: Front-loaded, Back-loaded, S-curve placeholder.
- [ ] Manual daily override table with auto-fill.
- [ ] Auto-recalc on changes to totals or durations; sparkline preview.

**Acceptance:**
- [ ] Unit tests recompute buckets when duration changes.
- [ ] E2E: change duration 5→10 days expands distribution as expected.

---

## 18) Import/Export (Excel)
- [ ] Downloadable template (sheets: WBS, Activities, Logic) with documented columns.
- [ ] Import flow: upload → validate → diff preview → apply all/abort.
- [ ] Export current project to XLSX (same sheets).

**Acceptance:**
- [ ] Mapper/validator unit tests (invalid IDs, missing refs).
- [ ] E2E: import a small project, verify counts/links; export and open basic structure.

---

## 19) Dashboards MVP
- [ ] Widgets: Overall % complete, SPI trend (line), milestone list with status, float histogram.
- [ ] Filters by WBS segment and status.
- [ ] Save a dashboard view; restore on reload.

**Acceptance:**
- [ ] Unit tests for aggregations/selectors.
- [ ] E2E checks numbers render and filters apply.

---

## 20) Baselines & Variance
- [ ] Create Baseline snapshot (read-only).
- [ ] Gantt overlay: baseline thin gray vs current.
- [ ] Variance columns: Start Var, Finish Var.

**Acceptance:**
- [ ] Unit test for snapshot creation.
- [ ] E2E: create baseline, change durations, overlay and variance update.

---

## 21) Versioning & Update Reports
- [ ] On each update cycle (e.g., Data Date change), auto-create Version with note.
- [ ] Compare versions: changed activities, critical path changes, exceptions list.
- [ ] Export “Update Report” to PDF (minimal server render).

**Acceptance:**
- [ ] Unit test: diff generator correctness.
- [ ] E2E: two updates then compare; export PDF exists and opens.

---

## 22) Security, Roles, Audit
- [ ] JWT auth with refresh rotation.
- [ ] RBAC: OWNER/EDITOR/VIEWER enforcement on API and UI.
- [ ] Audit middleware capturing create/update/delete with before/after.

**Acceptance:**
- [ ] Supertest: forbidden edits for VIEWER.
- [ ] E2E: viewer login hides edit controls.
- [ ] Audit entries visible in admin panel/logs.

---

## 23) Performance & Large Data
- [ ] DB indexes on FKs; measured query plans.
- [ ] Pagination for grid APIs; server-side sort/filter.
- [ ] Gantt/grid virtualization tuning; memoized selectors.
- [ ] Load test seed for 10k activities & p95 thresholds in CI.

**Acceptance:**
- [ ] Perf job outputs metrics; thresholds enforced.
- [ ] E2E: open 10k project; scrolling FPS within target.

---

## 24) Packaging & Runbook
- [ ] Docker images for api/web; `docker-compose.prod.yml` example.
- [ ] README “first hour” guide: env, seed demo, commands, troubleshooting.
- [ ] Changelog template; version bump script.
- [ ] Backups & restore notes for Postgres.

**Acceptance:**
- [ ] One command to run prod-like stack locally.
- [ ] New devs can get data loaded in <15 minutes (document timing).

---

## 25) QA, Accessibility, and UAT
- [ ] a11y pass on core screens (tree, grid, Gantt focus/keyboard).
- [ ] Cross-browser smoke (Chromium/WebKit/Firefox).
- [ ] UAT script for planner workflows (create → link → run → progress → baseline → report).

**Acceptance:**
- [ ] a11y lint and keyboard nav verified.
- [ ] UAT results documented; issues triaged/closed.

---

## 26) Launch Checklist
- [ ] Final schema freeze & migration plan.
- [ ] Default roles and demo account enabled/disabled per environment.
- [ ] Logging levels & retention; rotate secrets.
- [ ] Error tracking and uptime checks enabled.
- [ ] Backup/restore drill documented.

**Acceptance:**
- [ ] Release tag cut; artifacts built & signed (if applicable).
- [ ] Rollback plan documented and tested.

---

## 27) Post‑MVP Backlog (Tracked, Not in Current Scope)
- [ ] Resource leveling and histograms.
- [ ] Multi-user real-time editing.
- [ ] P6/MS Project direct import/export (native formats).
- [ ] Scenario planning / what-if analysis.
- [ ] Mobile simplified UI.
- [ ] Internationalization and RTL support.

---

## Running Gates (apply to every PR)
- [ ] Unit tests added/updated and passing.
- [ ] Supertest/API tests updated (if API affected).
- [ ] E2E added/updated for user-visible changes.
- [ ] Types clean with `tsc --noEmit`.
- [ ] Docs updated (README, OpenAPI, CHANGELOG).
- [ ] a11y check for new UI components.
- [ ] Performance considerations (no O(n^2) regressions on grid/Gantt).


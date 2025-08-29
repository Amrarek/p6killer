{\rtf1\ansi\ansicpg1252\cocoartf2818
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset178 GeezaPro;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww19220\viewh15660\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 Below is a practical, implementation-first blueprint that turns your CPM scheduling software spec into a safe, test-driven, incremental build. I start with a top-level plan, then iteratively break it into smaller chunks (twice), pressure-test sizing, and finally provide a full series of self-contained LLM prompts\'97each designed to implement one step with tests and to integrate cleanly so there\'92s no orphaned code. The plan is grounded in your uploaded specification.&#x20;\
\
---\
\
# 1) System blueprint (high-level)\
\
**Tech choices**\
\
* **Monorepo** (pnpm + Turborepo) with packages: `web` (React + Vite), `api` (Node/Express + Zod), `engine` (pure TypeScript CPM core), `db` (Prisma + PostgreSQL), `shared` (types/constants), `e2e` (Playwright).\
* **Testing**: Vitest (unit), Supertest (API), Playwright (E2E), Contract tests (Zod schemas).\
* **CI**: GitHub Actions (lint, typecheck, unit, e2e), Docker build.\
* **Infra (local/dev)**: Docker Compose (api, db, pgAdmin, storage emulator), seeding scripts.\
* **Security**: Auth (JWT w/ rotation), role model (Owner/Editor/Viewer), input validation on all boundaries.\
* **Observability**: pino logs, health checks, OpenAPI docs, basic metrics.\
\
**Functional pillars (from spec)**\
\
1. Project setup wizard (location, calendars, templates/import).\
2. WBS & Activity grid (excel-like editing).\
3. Logic editor & validation (FS/SS/FF, positive lag, circular checks).\
4. CPM engine (forward/backward pass, float, critical path).\
5. Gantt rendering with perfect row alignment, two-tier timescale, critical coloring.\
6. Progress & data date line, simple EV fields.\
7. Cost & man-hours (uniform and selectable distributions; manual override; auto-recalc).\
8. Import/export (Excel MVP, later P6/MSP).\
9. Dashboards & reporting MVP.\
10. Baselines, versioning, audit log.&#x20;\
\
**MVP scope (strict)**\
\
* Wizard (create project, calendars via location), WBS/Activity CRUD, Logic FS/SS/FF (+ lag), CPM compute, aligned Gantt (planned only), Data Date marker, uniform cost/man-hours + S-curve data, Excel import/export, single baseline snapshot, versioning on update, basic dashboards, audit log.&#x20;\
\
---\
\
# 2) Level-1 milestones (coarse)\
\
1. **Dev foundation & CI**\
2. **Domain model & DB**\
3. **CPM engine v1** (pure TS, tested)\
4. **API v1** (projects, calendars, WBS, activities, logic)\
5. **Web shell & activity grid**\
6. **Logic pane & validation**\
7. **Gantt v1 (planned)**\
8. **Progress & Data Date**\
9. **Cost/man-hour distributions (uniform + presets)**\
10. **Import/Export (Excel)**\
11. **Dashboards MVP**\
12. **Baselines & versioning**\
13. **Security, roles, audit**\
14. **Perf pass & large data QA**\
15. **Packaging (Docker) & docs**\
\
---\
\
# 3) Level-2 epics (breakdown per milestone)\
\
**1) Dev foundation & CI**\
\
* Monorepo init, lint/format/typecheck.\
* Test harnesses (Vitest/API/Playwright).\
* Docker Compose for db/api/web.\
* GitHub Actions CI.\
\
**2) Domain model & DB**\
\
* Prisma schema: Project, Calendar, WBS, Activity, Relationship, Baseline, Version, Cost, ManHour, Audit, User, Role.\
* Migrations + seed.\
* Repository functions + unit tests.\
\
**3) CPM engine v1**\
\
* Entities (ActivityNode, Edge).\
* Calendars & working days calc (basic).\
* Forward pass, backward pass, TF/FF, critical.\
* Validation hooks (no negative lag, SF excluded).\
* Pure unit tests from crafted mini networks.\
\
**4) API v1**\
\
* Zod contracts for all routes; OpenAPI generator.\
* Projects + calendars CRUD; WBS CRUD; Activity CRUD; Relationship CRUD.\
* `POST /schedule/run` integrates engine.\
\
**5) Web shell & activity grid**\
\
* App layout, left WBS tree, center grid, right details.\
* Grid editing, sorting, filtering, keyboard nav.\
* Form validation mirroring Zod.\
\
**6) Logic pane & validation**\
\
* Predecessor/successor tables, typeahead, lag input.\
* Circular detection via engine checker.\
* Error surfacing UX.\
\
**7) Gantt v1 (planned)**\
\
* Virtualized rows; two-tier scale; row alignment with grid; critical styling.\
* Hover tooltips; selection sync.\
\
**8) Progress & Data Date**\
\
* Data Date state + vertical line; status rules; Actual Start/Finish; % complete; remaining duration; EV scaffolding.\
\
**9) Cost/man-hours**\
\
* Uniform distribution baseline; presets (front/back/S-curve placeholder); manual override table; auto-recalc on change.\
\
**10) Import/Export (Excel)**\
\
* XLSX import template (WBS, Activities, Logic).\
* Mapping with validation report; preview apply.\
* Export activities/WBS/logic.\
\
**11) Dashboards MVP**\
\
* SPI/S-curves, milestone tracker, float distribution.\
* Saved filters.\
\
**12) Baselines & versioning**\
\
* Snapshot schema; Gantt comparison overlay; variance fields; version history.\
\
**13) Security, roles, audit**\
\
* JWT auth, RBAC checks; audit middleware.\
* Access logs.\
\
**14) Perf pass**\
\
* Indexes, pagination, virtual UI, memoization.\
* 10k activities test.\
\
**15) Packaging & docs**\
\
* Docker images; `.env` templates; runbook; seed demo.\
\
---\
\
# 4) Level-3 tasking (iterated sizing)\
\
To ensure safe, testable increments, the first four milestones are broken into fine-grained tasks with explicit test artifacts. The rest follow the same pattern in the prompts section.\
\
**Milestone 1: Dev foundation & CI**\
\
* T1: Init Turborepo + pnpm workspaces (`web`, `api`, `engine`, `shared`, `e2e`).\
* T2: ESLint/Prettier/TypeScript configs shared.\
* T3: Vitest in `engine` + sample test.\
* T4: Express skeleton in `api` + health route + Supertest.\
* T5: Playwright scaffold in `e2e` hitting `web` hello.\
* T6: Docker Compose (Postgres, api, web proxy).\
* T7: GitHub Actions (lint/type/unit/e2e matrix).\
\
**Milestone 2: Domain model & DB**\
\
* T1: Prisma schema v1 + migration.\
* T2: Seed script (one project, calendars).\
* T3: Repositories with unit tests (using a test db).\
* T4: Zod types in `shared` for domain.\
\
**Milestone 3: CPM engine v1**\
\
* T1: Graph model & calendar working-day utils.\
* T2: Forward pass w/ tests.\
* T3: Backward pass w/ tests.\
* T4: Float & critical detection w/ tests.\
* T5: Relationship validation (FS/SS/FF only, positive lag) tests.\
* T6: Circular detection tests.\
* T7: Engine integration facade (inputs/outputs typed) + golden tests.\
\
**Milestone 4: API v1**\
\
* T1: Zod route schemas + OpenAPI generation.\
* T2: Projects/calendars CRUD with Supertest.\
* T3: WBS CRUD with Supertest.\
* T4: Activities CRUD with Supertest.\
* T5: Relationships CRUD with Supertest.\
* T6: `POST /schedule/run` invoking engine with Supertest fixtures.\
\
**Right-sizing check**\
\
* Each task creates/extends tests before implementation.\
* No task crosses boundaries without contracts in `shared`.\
* Every \'93UI\'94 task wires to minimal API stubs to avoid orphans.\
* Each API adds seeds + contract tests; each engine change keeps golden cases.\
* Scope creep (e.g., resource leveling, multi-user edits) deferred post-MVP.&#x20;\
\
---\
\
# 5) Test-driven implementation prompts (end-to-end, all written out)\
\
**How to use these**: Each prompt is **standalone**: it restates assumptions, desired files/structures, acceptance tests, and outputs. They build logically, but **do not reference other prompts**. Copy one prompt at a time into your code-generation LLM.\
\
---\
\
### Prompt 01 \'97 Monorepo & toolchain scaffold\
\
```text\
You are an expert TypeScript full-stack engineer. Create a Turborepo monorepo using pnpm workspaces with these packages:\
- packages/shared (TS only)\
- packages/engine (TS library)\
- apps/api (Node + Express)\
- apps/web (React + Vite)\
- apps/e2e (Playwright tests)\
\
Requirements:\
1) Configure root TypeScript, ESLint (typescript-eslint), and Prettier with a shared base config used by all packages.\
2) Set up pnpm scripts per package and turbo pipeline:\
   - lint, typecheck, test, build\
3) Add Vitest to packages/engine; add a sample unit test proving the test runner works.\
4) In apps/api, create an Express server with a GET /health route returning \{status:"ok"\} and Supertest-based test.\
5) In apps/web, create a minimal React app rendering \'93CPM App\'94 and an npm script to run dev on port 5173.\
6) In apps/e2e, set up Playwright with one test that opens http://localhost:5173 and asserts \'93CPM App\'94 is visible. Provide a dev script that concurrently runs api, web, and then e2e.\
7) Provide all package.json scripts and a README with exact pnpm/turbo commands to run: lint, typecheck, test, dev.\
\
Deliverables:\
- Folder tree, key config files (tsconfig, .eslintrc, .prettierrc), representative code, and all tests.\
- Ensure everything runs locally without internet beyond npm registry (no external APIs).\
- Do not skip writing the tests first, then the minimal code to make them pass.\
```\
\
### Prompt 02 \'97 Docker Compose & local dev environment\
\
```text\
Create Docker Compose for local development:\
- Services: postgres:16, api (build from apps/api), web (build from apps/web), pgadmin.\
- Volumes for Postgres data; expose Postgres 5432, API 3000, Web 5173, pgAdmin 8080.\
- Healthchecks for db and api.\
- Provide Dockerfiles for api and web with multi-stage builds (dev and prod).\
- Add a `make dev` (or npm script) that brings up the stack, waits for health, then prints the URLs.\
\
Acceptance:\
- Running the dev command starts all services; visiting the web URL shows \'93CPM App\'94; hitting /health on the API returns \{status:"ok"\}.\
- Provide the full compose.yaml, Dockerfiles, and updated README steps.\
```\
\
### Prompt 03 \'97 CI pipeline (GitHub Actions)\
\
```text\
Add .github/workflows/ci.yml that:\
- Triggers on PR and push to main.\
- Matrix: node 20.x on ubuntu-latest.\
- Steps: checkout, pnpm install, turbo run lint,typecheck,test, then build.\
- Cache pnpm store and turbo.\
- Upload Playwright report as artifact.\
- Provide badge snippet for README.\
\
Acceptance:\
- YAML file with clear jobs and caching config.\
- README updated with the CI badge and how to view artifacts.\
```\
\
### Prompt 04 \'97 Database schema (Prisma) & seeding\
\
```text\
Implement PostgreSQL via Prisma in apps/api:\
- Models (with ids as cuid): User, Project, Calendar, WBS, Activity, Relationship, Baseline, Version, Cost, ManHour, Audit, Role.\
- Essentials:\
  - Project: name, location, startDate, currency\
  - Calendar: name, workingDays, hoursPerDay, exceptions (json)\
  - WBS: projectId, code, name, parentId\
  - Activity: projectId, wbsId, activityId, name, durationDays, calendarId, constraintType?, constraintDate?\
  - Relationship: projectId, predActivityId, succActivityId, type (FS|SS|FF), lagDays >= 0\
  - Baseline: snapshot json, createdAt\
  - Version: createdAt, note\
  - Cost: activityId, planned, actual, distribution json\
  - ManHour: activityId, planned, actual, distribution json\
  - Audit: actorId, table, rowId, before json, after json, createdAt\
  - Role: userId, projectId, role (OWNER|EDITOR|VIEWER)\
- Create initial migration and seed: one user, one sample project (Riyadh), calendars (Site/Office/Delivery), small WBS, 3 activities with FS links.\
- Add npm scripts: prisma generate, migrate, seed.\
- Add a repository layer with unit tests (Vitest) that reads/writes Projects, Activities, Relationships.\
\
Acceptance:\
- prisma/schema.prisma, seed script, repo functions with tests that create/read WBS, Activities, Relationships.\
- All tests green against a test database (document how to run with Docker).\
```\
\
### Prompt 05 \'97 Shared contracts (Zod) and OpenAPI generator\
\
```text\
In packages/shared:\
- Define Zod schemas and TS types for: Project, Calendar, WBS, Activity, Relationship, ScheduleRunInput, ScheduleRunResult.\
- Provide a function to derive OpenAPI spec from Zod (using zod-to-openapi) and emit openapi.json in apps/api at build time.\
- Add unit test validating that key schemas parse/guard correctly.\
\
Acceptance:\
- Zod schemas with refinements: relationship type limited to FS/SS/FF, lagDays >= 0.\
- Script to emit openapi.json; test proving invalid payloads are rejected.\
```\
\
### Prompt 06 \'97 CPM engine: graph & calendar utils\
\
```text\
In packages/engine:\
- Implement pure TS functions:\
  - buildGraph(activities, relationships)\
  - isWorkingDay(date, calendar)\
  - addWorkingDays(date, days, calendar)\
- Ensure calendars support 5/6/7 day weeks and per-day hours (simplified to day-level for now).\
- Unit tests:\
  - Graph nodes/edges are correct.\
  - addWorkingDays respects weekends and exceptions.\
\
Acceptance:\
- Vitest suite with clear fixtures; 100% pass.\
```\
\
### Prompt 07 \'97 CPM engine: forward & backward passes\
\
```text\
Extend packages/engine with:\
- forwardPass(graph, calendars, projectStart)\
- backwardPass(graph, calendars, projectStart)\
- computeFloatAndCritical(graph)\
\
Rules:\
- No SF; allow FS/SS/FF; positive lag only (working days on successor calendar).\
- Return Early/Late dates for each activity, Total Float, Free Float, and a boolean isCritical.\
\
Tests:\
- Provide three network fixtures (simple chain, parallel SS, FF), expected results documented as golden tests.\
- Verify critical activities match expectations.\
\
Acceptance:\
- All tests pass; functions are pure and deterministic.\
```\
\
### Prompt 08 \'97 Engine integration facade\
\
```text\
Add a single facade function:\
- runSchedule(\{ projectStart, activities, relationships, calendars \}): ScheduleRunResult\
- Internally: buildGraph \uc0\u8594  forwardPass \u8594  backwardPass \u8594  computeFloatAndCritical.\
- Validate inputs via Zod from packages/shared; return normalized results (ISO dates, floats in days).\
\
Tests:\
- One end-to-end case comparing outputs to a golden JSON.\
- Negative test: a relationship with negative lag fails validation.\
\
Acceptance:\
- Facade ready for API consumption; tests pass.\
```\
\
### Prompt 09 \'97 API v1: routes & contracts\
\
```text\
In apps/api:\
- Add routes with Zod validation and Supertest tests:\
  - POST /projects (create), GET /projects/:id\
  - POST /projects/:id/calendars\
  - POST /projects/:id/wbs\
  - POST /projects/:id/activities\
  - POST /projects/:id/relationships\
  - POST /projects/:id/schedule/run \uc0\u8594  calls engine facade and returns results\
\
Conventions:\
- Strict input validation, typed responses via Zod inference.\
- Errors return 400 with details.\
\
Acceptance:\
- Supertest suite creating a mini project, posting activities/relationships, running schedule; assertions on computed dates/float.\
```\
\
### Prompt 10 \'97 Web: application shell & WBS tree\
\
```text\
In apps/web (React + Vite):\
- Create a three-pane layout: left WBS tree (collapsible), center area (grid placeholder), right details panel.\
- WBS tree: add child/sibling, indent/outdent, delete, rename; backed by API routes.\
- Global error boundary and toast notifications.\
\
Tests:\
- Component unit tests (Vitest + React Testing Library) for WBS interactions (mock API).\
- E2E (Playwright): create WBS nodes and verify persistence.\
\
Acceptance:\
- UI responsive and accessible (basic ARIA on tree).\
```\
\
### Prompt 11 \'97 Web: activity grid (excel-like)\
\
```text\
Implement a virtualized activity grid:\
- Columns: Activity ID, Name, Duration (days), Calendar, ConstraintType, ConstraintDate.\
- Keyboard navigation (arrows, Enter, Tab), inline editing, bulk select + delete.\
- Column resizing, sorting, filter by WBS context.\
\
Tests:\
- Unit tests for editors and validators.\
- E2E: add 20 activities, edit durations, ensure data persists via API.\
\
Acceptance:\
- Smooth scroll with 1,000 rows; no jank.\
```\
\
### Prompt 12 \'97 Logic pane (predecessors/successors) with validation\
\
```text\
Create a bottom logic pane:\
- Two tables: Predecessors and Successors for the selected activity.\
- Add relationship modal with typeahead to search activities, relationship type (FS/SS/FF), lag (days).\
- Validation: reject SF, reject negative lag, show inline error banners.\
\
Tests:\
- Unit tests on the add/edit form (invalid cases).\
- E2E: create links and verify they appear both sides correctly.\
\
Acceptance:\
- No circular detection yet (next prompt will use engine check).\
```\
\
### Prompt 13 \'97 Circular logic detection & UX surfacing\
\
```text\
Add a circular logic check:\
- When saving relationships, call a lightweight engine function to detect cycles.\
- If a cycle is found, show a blocking modal with the cycle path.\
- Provide tests: a crafted cycle should be caught; a valid network passes.\
\
Acceptance:\
- Unit test for cycle detection function; E2E that attempts to create a cycle and sees the modal.\
```\
\
### Prompt 14 \'97 Gantt v1 with perfect row alignment\
\
```text\
Implement Gantt chart:\
- Virtualized rows matching the activity grid row heights and order; perfect alignment guaranteed.\
- Two-tier time scale (Month/Week); today line; critical path bars in red; planned bars for others.\
- Hover tooltip shows Early Start/Finish, Float; click selects row in grid.\
\
Tests:\
- Visual alignment test (DOM position checks).\
- E2E: create activities with different durations, run schedule, see bars aligned and critical marked.\
\
Acceptance:\
- Smooth horizontal/vertical scrolling; no misalignment on zoom.\
```\
\
### Prompt 15 \'97 Data Date & status rules\
\
```text\
Add Data Date state:\
- Project-level Data Date with a vertical line in Gantt.\
- Status rules: Not Started (0%), In Progress (AS set, no AF), Completed (AF set).\
- Progress form with Actual Start/Finish, % complete, Remaining Duration; updates computed status.\
\
Tests:\
- Unit tests for status transitions.\
- E2E: set Data Date, update progress, verify status and Gantt visuals.\
\
Acceptance:\
- Cannot enter actuals after Data Date; show inline warning.\
```\
\
### Prompt 16 \'97 Earned Value scaffolding (PV/EV/AC basics)\
\
```text\
Implement basic EV fields:\
- PV from baseline + planned costs (stub for now: sum planned cost up to Data Date).\
- EV = PV \'d7 Physical % Complete; AC = user-entered actual cost.\
- Show SPI and CPI on a small panel.\
\
Tests:\
- Unit tests for EV math with fixture data.\
- E2E: enter costs and % complete; verify SPI/CPI update.\
\
Acceptance:\
- Values displayed with two decimals; divides-by-zero handled gracefully.\
```\
\
### Prompt 17 \'97 Cost & man-hour distributions (uniform + presets)\
\
```text\
Add distribution models:\
- Uniform distribution over activity duration (default).\
- Presets: Front-loaded, Back-loaded, S-curve placeholder; manual daily override table.\
- Auto-recalc when duration or totals change; trigger recalculation on edits.\
\
Tests:\
- Unit tests that recompute daily buckets when duration changes.\
- E2E: change duration from 5 to 10 days and see distribution auto-expand.\
\
Acceptance:\
- API persists distribution json per activity; web renders mini sparkline preview.\
```\
\
### Prompt 18 \'97 Excel import (template + preview) & export\
\
```text\
Add XLSX import/export:\
- Provide a downloadable template with sheets: WBS, Activities, Logic (columns documented).\
- Import flow: upload \uc0\u8594  validate \u8594  show a diff/preview \u8594  apply.\
- Export: current project to XLSX with same sheets.\
\
Tests:\
- Unit tests for mapper/validator functions (invalid IDs, missing refs).\
- E2E: import a small project; verify counts and relationships; then export and inspect basic structure.\
\
Acceptance:\
- Validation report with row numbers and messages; no partial apply without user confirmation.\
```\
\
### Prompt 19 \'97 Dashboards MVP\
\
```text\
Create dashboards page:\
- Widgets: Overall % complete, SPI trend (line), milestone list with status, float distribution histogram.\
- Filters: by WBS segment, by status.\
\
Tests:\
- Unit tests for selectors/aggregations.\
- E2E: create data, open dashboard, verify widget numbers and filtering.\
\
Acceptance:\
- Save a dashboard view; restore on reload.\
```\
\
### Prompt 20 \'97 Baselines & Gantt comparison\
\
```text\
Implement baselines:\
- Create baseline snapshot (project state \uc0\u8594  Baseline.snapshot).\
- Gantt overlay: baseline bars (thin, gray) vs current bars.\
- Variance columns (Start Var, Finish Var).\
\
Tests:\
- Unit test for snapshot creation.\
- E2E: create baseline, edit durations, see Gantt variance and fields update.\
\
Acceptance:\
- Baselines read-only; only admin can delete.\
```\
\
### Prompt 21 \'97 Versioning & update reports\
\
```text\
Add versioning:\
- On each update cycle (Data Date change), auto-create Version with note.\
- \'93Compare versions\'94 page with changed activities, critical path changes, and exceptions.\
\
Tests:\
- Unit tests for diff generator.\
- E2E: two updates, then compare; verify a changed set is shown.\
\
Acceptance:\
- Export \'93Update Report\'94 to PDF (server-side render minimal for now).\
```\
\
### Prompt 22 \'97 Security: auth, roles, and guards\
\
```text\
Security pass:\
- JWT-based auth with refresh rotation.\
- RBAC: OWNER/EDITOR/VIEWER per project.\
- Middleware to enforce on API routes; UI hides disallowed actions.\
\
Tests:\
- Supertest: routes forbidden for VIEWER edits.\
- E2E: log in as viewer and ensure editing controls disabled.\
\
Acceptance:\
- Audit entries created for create/update/delete.\
```\
\
### Prompt 23 \'97 Performance & large data QA\
\
```text\
Optimize for 10k activities:\
- DB indexes on foreign keys; pagination for grid API; server-side sorting/filtering.\
- Gantt and grid virtualization tuned; memoized selectors.\
- Load test script that seeds 10k activities and measures p95 responses.\
\
Tests:\
- Automated perf test output in CI (threshold assertions).\
- E2E: open a 10k project; scroll; ensure FPS doesn\'92t drop below target.\
\
Acceptance:\
- Document performance results in README.\
```\
\
### Prompt 24 \'97 Packaging & developer runbook\
\
```text\
Finalize packaging:\
- Docker images for api and web; docker-compose.prod example.\
- README \'93first hour\'94 guide: prerequisites, environment variables, seed demo, common commands, troubleshooting, and test strategy.\
- Changelog template; contribution guide.\
\
Acceptance:\
- One command to run prod-like stack locally.\
```\
\
---\
\
# 6) Why these steps are \'93right-sized\'94\
\
* **Small, safe, test-first**: Each prompt introduces one concept at a time and ships tests *before* code\'97lowering risk of regressions.\
* **Always integrated**: UI prompts call existing API stubs; API calls engine facades; engine is pure and independently tested. No dead code.\
* **Meaningful progress**: Every step unlocks visible capability (grid \uc0\u8594  logic \u8594  Gantt \u8594  EV \u8594  import/export \u8594  dashboards) aligned with your spec MVP.&#x20;\
* **Early correctness**: CPM engine verified with golden fixtures early, reducing downstream surprises in Gantt and reporting.\
* **Defers complexity**: Advanced features (resource leveling, multi-user realtime, mobile) are postponed per your roadmap to keep momentum.&#x20;\
\
---\
\
}
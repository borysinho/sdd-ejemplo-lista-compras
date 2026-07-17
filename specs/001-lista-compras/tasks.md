# Tasks: Lista de compras

**Input**: Design documents from `/specs/001-lista-compras/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui-contract.md, quickstart.md

**Tests**: Se incluyen tareas de pruebas manuales porque el usuario solicito verificar criterios de aceptacion. No se agregan pruebas automatizadas en Sprint 1.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1 = HU-001, US2 = HU-002)
- Include exact file paths in descriptions

## Path Conventions

- Static web app at repository root
- Feature docs under `specs/001-lista-compras/`
- Scrum docs under `docs/scrum/`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the static app skeleton and local documentation folders.

- [ ] T001 Create static app directories `css/`, `js/`, and `docs/scrum/` at repository root
- [ ] T002 Create base HTML document with linked stylesheet and scripts in `index.html`
- [ ] T003 [P] Create base stylesheet file in `css/styles.css`
- [ ] T004 [P] Create empty JavaScript module files in `js/state.js`, `js/actions.js`, and `js/app.js`
- [ ] T005 [P] Create manual acceptance evidence directory in `specs/001-lista-compras/manual-tests/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Define shared UI anchors, in-memory state, and rendering conventions required by both user stories.

**CRITICAL**: No user story work can begin until this phase is complete.

- [ ] T006 Add required UI regions for title, product form, validation message, pending count, empty state, and product list in `index.html`
- [ ] T007 Implement in-memory product collection, id generation, product creation shape, and pending count selector in `js/state.js`
- [ ] T008 Implement shared render function skeleton for empty state, product list, validation message, and pending count in `js/app.js`
- [ ] T009 Add base responsive layout, form, list, empty state, error, pending, and purchased visual styles in `css/styles.css`

**Checkpoint**: Foundation ready - HU-001 and HU-002 implementation can now begin.

---

## Phase 3: HU-001 - Agregar producto (Priority: P1) MVP

**Goal**: A user can add a product with a required name and see it listed as pending.

**Independent Test**: Open `index.html`, add `Leche`, confirm it appears as pending, then try an empty name and confirm the list does not change.

### Manual Tests for HU-001

- [ ] T010 [P] [US1] Document manual test for adding a valid product in `specs/001-lista-compras/manual-tests/hu-001-add-valid.md`
- [ ] T011 [P] [US1] Document manual test for rejecting an empty or spaces-only product name in `specs/001-lista-compras/manual-tests/hu-001-reject-empty.md`
- [ ] T012 [P] [US1] Document manual test for listing multiple products in insertion order in `specs/001-lista-compras/manual-tests/hu-001-list-order.md`

### Implementation for HU-001

- [ ] T013 [US1] Implement name normalization and required-name validation for product creation in `js/actions.js`
- [ ] T014 [US1] Implement add-product action that stores valid products as pending in `js/actions.js`
- [ ] T015 [US1] Wire product form submit/click events to add-product action in `js/app.js`
- [ ] T016 [US1] Render added products in insertion order with pending state in `js/app.js`
- [ ] T017 [US1] Show validation feedback without changing the list when product name is invalid in `js/app.js`
- [ ] T018 [US1] Run and record HU-001 manual acceptance results in `specs/001-lista-compras/manual-tests/hu-001-summary.md`

**Checkpoint**: HU-001 is fully functional and testable independently.

---

## Phase 4: HU-002 - Marcar producto comprado (Priority: P2)

**Goal**: A user can toggle a product between pending and purchased and see the pending count update immediately.

**Independent Test**: Open `index.html`, add three products, mark one as purchased, confirm the product state changes and pending count decreases from 3 to 2.

### Manual Tests for HU-002

- [ ] T019 [P] [US2] Document manual test for marking one pending product as purchased in `specs/001-lista-compras/manual-tests/hu-002-mark-purchased.md`
- [ ] T020 [P] [US2] Document manual test for toggling a purchased product back to pending in `specs/001-lista-compras/manual-tests/hu-002-toggle-pending.md`
- [ ] T021 [P] [US2] Document manual test for pending count reaching zero when all products are purchased in `specs/001-lista-compras/manual-tests/hu-002-zero-pending.md`

### Implementation for HU-002

- [ ] T022 [US2] Implement toggle-purchased action by product id in `js/actions.js`
- [ ] T023 [US2] Add checkbox or equivalent toggle control for each product in `js/app.js`
- [ ] T024 [US2] Wire product toggle events to update state and rerender the list in `js/app.js`
- [ ] T025 [US2] Render purchased products with distinct visual state in `js/app.js`
- [ ] T026 [US2] Render pending count from state after every add or toggle action in `js/app.js`
- [ ] T027 [US2] Add purchased-state styling for list items and controls in `css/styles.css`
- [ ] T028 [US2] Run and record HU-002 manual acceptance results in `specs/001-lista-compras/manual-tests/hu-002-summary.md`

**Checkpoint**: HU-001 and HU-002 both work in the same local page.

---

## Phase 5: Manual Acceptance & Scrum Documentation

**Purpose**: Verify acceptance criteria and produce required Scrum evidence for the academic Sprint.

- [ ] T029 Validate SC-001 through SC-005 from `specs/001-lista-compras/spec.md` and record results in `specs/001-lista-compras/manual-tests/acceptance-criteria.md`
- [ ] T030 Validate UI contract required elements and user actions from `specs/001-lista-compras/contracts/ui-contract.md` in `specs/001-lista-compras/manual-tests/ui-contract.md`
- [ ] T031 [P] Create Scrum R-1 definition document from current spec context in `docs/scrum/r1-definicion-inicial.md`
- [ ] T032 [P] Create Scrum R-2 Sprint Planning and Sprint Backlog using this task list in `docs/scrum/r2-sprint-planning.md`
- [ ] T033 [P] Create Scrum R-3 execution log template for daily progress and increment evidence in `docs/scrum/r3-ejecucion-sprint.md`
- [ ] T034 [P] Create Scrum R-4 Sprint Review template for acceptance and observations in `docs/scrum/r4-sprint-review.md`
- [ ] T035 [P] Create Scrum R-5 Sprint Retrospective template for lessons learned and improvement actions in `docs/scrum/r5-retrospective.md`
- [ ] T036 [P] Create Scrum traceability matrix linking HU-001, HU-002, tasks, acceptance criteria, and evidence in `docs/scrum/matriz-trazabilidad.md`
- [ ] T037 Update quickstart references to the manual test checklist and Scrum evidence paths in `specs/001-lista-compras/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion and blocks user story implementation.
- **HU-001 (Phase 3)**: Depends on Foundational completion and is the MVP.
- **HU-002 (Phase 4)**: Depends on Foundational completion and needs at least one product flow from HU-001 for realistic validation.
- **Manual Acceptance & Scrum Documentation (Phase 5)**: Depends on the implemented stories being ready for verification.

### User Story Dependencies

- **HU-001 / US1 (P1)**: Can start after Foundational phase. No dependency on HU-002.
- **HU-002 / US2 (P2)**: Can start after Foundational phase, but final manual validation depends on the add-product flow from HU-001.

### Within Each User Story

- Manual test definitions should be written before executing acceptance checks.
- State actions in `js/actions.js` should be implemented before DOM event wiring in `js/app.js`.
- Rendering and styles can be refined after the state transition works.
- Each story must reach its checkpoint before being marked complete.

### Parallel Opportunities

- T003, T004, and T005 can run in parallel after T001.
- T010, T011, and T012 can run in parallel because they write distinct HU-001 manual test files.
- T019, T020, and T021 can run in parallel because they write distinct HU-002 manual test files.
- Scrum documentation tasks T031 through T036 can run in parallel after implementation evidence exists.

---

## Parallel Example: HU-001

```bash
Task: "Document manual test for adding a valid product in specs/001-lista-compras/manual-tests.md"
Task: "Document manual test for rejecting an empty or spaces-only product name in specs/001-lista-compras/manual-tests.md"
Task: "Document manual test for listing multiple products in insertion order in specs/001-lista-compras/manual-tests.md"
```

---

## Parallel Example: HU-002

```bash
Task: "Document manual test for marking one pending product as purchased in specs/001-lista-compras/manual-tests.md"
Task: "Document manual test for toggling a purchased product back to pending in specs/001-lista-compras/manual-tests.md"
Task: "Document manual test for pending count reaching zero when all products are purchased in specs/001-lista-compras/manual-tests.md"
```

---

## Implementation Strategy

### MVP First (HU-001 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: HU-001 Agregar producto.
4. Stop and validate HU-001 manually with files under `specs/001-lista-compras/manual-tests/`.

### Incremental Delivery

1. Deliver HU-001 so the app can add and list pending products.
2. Deliver HU-002 so products can be marked purchased and pending count stays correct.
3. Complete manual acceptance checks and Scrum evidence.

### Parallel Team Strategy

1. One person prepares HTML and shared render structure.
2. One person prepares state/actions.
3. One person prepares manual test checklist and Scrum documentation.
4. Integrate on the local page and validate the two HU checkpoints.

## Notes

- Sprint 1 deliberately excludes login, backend, database, deployment, deletion, editing, sorting, categories, and persistent storage.
- Keep all tasks small enough to complete and verify independently.
- Commit after each logical group when the project is inside a valid Git repository.

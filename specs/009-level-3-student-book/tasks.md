---

description: "Task list for Level 3 Student Book"
---

# Tasks: Level 3 Student Book

**Input**: Design documents from `/specs/009-level-3-student-book/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/level-3-catalog.md, quickstart.md

**Tests**: Included. The plan and constitution (Principle IV, Test-First) require the new catalogue tests to be written and seen failing before the data change.

**Organization**: Grouped by user story. This feature is data-only: no code under `src/` changes except the regenerated `src/content/catalog.json`.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: US1 or US2 (from spec.md)

## Phase 1: Setup

**Purpose**: Confirm the inputs exist before changing anything.

- [X] T001 Verify `audio-source/level-3/sb/` contains contiguous `001.mp3`–`075.mp3` (75 files) and `docs/SOURCES.md` has 75 `level-3/sb` rows; record any discrepancy in `specs/009-level-3-student-book/research.md`; also have the owner confirm `001.mp3` is a spoken title (the basis for omitting track 1)
- [X] T002 Run `npm run build:catalog` on the unmodified tree and save a copy of `src/content/catalog.json` to the scratchpad as the baseline for the "other books unchanged" comparison (T014)

---

## Phase 2: Foundational

No blocking prerequisites beyond Phase 1 (no new dependencies, schema or code paths).

---

## Phase 3: User Story 1 - Practice with the Level 3 Student Book (Priority: P1) 🎯 MVP

**Goal**: Level 3 Student Book is a live book with Units 1–14 and tracks 2–75 (track 1 hidden), playable, resumable and scannable like Levels 2 and 4.

**Independent Test**: Home → Level 3 Student Book → Unit 1 → Track 2 plays; Unit 14 lists 70–75; Continue returns to the track.

### Tests for User Story 1 (write first, confirm they FAIL)

- [X] T003 [P] [US1] Create `tests/unit/level3-catalog.test.ts` modelled on `tests/unit/vol4-catalog.test.ts`: book `level-3-student-book` is a live `textbook` titled "English in Action 3: Student Book" with `titleTranslations.es` "English in Action 3: Libro del estudiante"; 14 units numbered "1"–"14" with the ranges 1: 2–5, 2: 6–10, 3: 11–13, 4: 14–21, 5: 22–26, 6: 27–32, 7: 33–36, 8: 37–43, 9: 44–48, 10: 49–54, 11: 55–58, 12: 59–64, 13: 65–69, 14: 70–75; 74 tracks each in exactly one unit; track label "1" absent; no `other-tracks` unit; every `file` matches `^level-3\/sb\/0\d\d\.mp3$` and exists under `audio-source/`
- [X] T004 [P] [US1] In `tests/unit/level3-catalog.test.ts` add resolution cases using `createCatalogApi`: `getBook('level-3-student-book')` is defined, and `unit-1`/`track-2` and `unit-14`/`track-75` resolve while `track-1` and `track-76` resolve to nothing (covers scanner/resume, FR-006)
- [X] T005 [P] [US1] Create `tests/e2e/level3.spec.ts` modelled on `tests/e2e/vol4.spec.ts`: click the "English in Action 3: Student Book" link, "Unit 1: The First Week", "Track 2"; expect URL `/b/level-3-student-book/u/unit-1/t/track-2`; press Play; reload home and confirm the Continue card returns to that URL
- [X] T006 [US1] Run `npx vitest run tests/unit/level3-catalog.test.ts` and confirm T003/T004 fail for the right reason (book not live yet)

### Implementation for User Story 1

- [X] T007 [US1] Fill the "SB tracks (SB3)" column of the Level 3 table in `docs/UNITS-DRAFT.md` with the 14 ranges `2-5`, `6-10`, `11-13`, `14-21`, `22-26`, `27-32`, `33-36`, `37-43`, `44-48`, `49-54`, `55-58`, `59-64`, `65-69`, `70-75` (same `a-b` format as the Level 2/4 tables); leave titles, pages and the WB3 column untouched
- [X] T008 [US1] Add `'3/sb': [1]` to the `OMITTED` map in `scripts/build-catalog.ts` so track 1 is not shown as an "Other tracks" unit
- [X] T009 [US1] Run `npm run build:catalog` to regenerate `src/content/catalog.json`; expect "4 books, 4 coming soon" and that `level-3-student-book` moved from `comingSoon` to `books`
- [X] T010 [US1] Run `npx vitest run tests/unit/level3-catalog.test.ts` and confirm T003/T004 now pass

**Checkpoint**: Level 3 Student Book is live and independently testable.

---

## Phase 4: User Story 2 - Other books unaffected (Priority: P2)

**Goal**: Only the Level 3 Student Book changes state; remaining placeholders and all other books and progress are untouched.

**Independent Test**: Home shows Level 3 Workbook, Level 1 SB/WB and Level 4 Workbook still greyed; Level 2/4 books and Continue state unchanged.

### Tests for User Story 2

- [X] T011 [US2] Update `tests/unit/coming-soon-catalog.test.ts`: remove `'level-3-student-book'` from `EXPECTED`, rename the test to "are exactly the four unreleased books"
- [X] T012 [P] [US2] Review `tests/component/coming-soon.test.tsx` (it renders a fixture catalogue): confirm it uses a fixture catalogue (not the real `catalog.json`) and passes unchanged; if it reads the real catalogue, update its Level 3 assertions so only the workbook is a placeholder
- [X] T013 [P] [US2] Review `tests/component/coming-soon-exclusion.test.tsx` and `tests/unit/catalog.test.ts` for assertions that count books or assume Level 3 is a placeholder; fix any that fail

### Verification for User Story 2

- [X] T014 [US2] Diff the regenerated `src/content/catalog.json` against the T002 baseline and confirm only `level-3-student-book` moved to `books` (with its units) and was removed from `comingSoon`; all Level 2 and Level 4 entries are byte-identical (FR-010, SC-004)
- [X] T015 [US2] Run `npm run check` and fix any failure caused by this feature (catalogue schema/`validateCatalog`, typecheck, lint, vitest)

**Checkpoint**: Both stories pass; other books unchanged.

---

## Phase 5: Polish & Cross-Cutting Concerns

- [X] T016 [P] Update `docs/TODO.md` (line 5): Level 3 Student Book is live (14 units, tracks 2–75, track 1 omitted as a title read); remaining placeholders are Level 1 SB/WB, Level 3 WB, Level 4 WB (four, not five)
- [X] T017 [P] Check `docs/DEPLOY.md` and confirm Level 3 SB audio (`level-3/sb`) is on the audio host (or note that `scripts/deploy-audio.sh` must run) before releasing the site
- [X] T018 Run `npm run test:e2e` (includes `tests/e2e/level3.spec.ts`, T005) and confirm it passes
- [ ] T019 Walk through `specs/009-level-3-student-book/quickstart.md` manually (home card, 14 units, Unit 1 = 2–5, Unit 14 = 70–75, Continue, scanner, Level 2/4 unchanged)

---

## Dependencies & Execution Order

- Phase 1 → Phase 3 → Phase 4 → Phase 5 (Phase 2 empty).
- Within US1: T003, T004, T005 (parallel) → T006 (confirm failing) → T007, T008 → T009 → T010.
- US2 depends on US1 (T009 regenerates the catalogue): T011 needs the new catalogue to pass; T014 needs T002 and T009.
- T016, T017 are independent of each other and can run any time after T009.

## Parallel Example

```text
T003 + T004 (same file, write together) alongside T005 (tests/e2e/level3.spec.ts)
T012 + T013 (read-only review of separate test files)
T016 + T017 (docs)
```

## Implementation Strategy

- **MVP**: Phase 1 + User Story 1 (T001–T010). This alone makes the book live.
- Then US2 to keep the existing suites green and prove no regressions, then polish and deploy audio before releasing.
- Test-first: do not run T007–T009 until T006 shows the new tests failing.

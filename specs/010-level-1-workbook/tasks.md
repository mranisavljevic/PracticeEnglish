---

description: "Task list for Level 1 Workbook"
---

# Tasks: Level 1 Workbook

**Input**: Design documents from `/specs/010-level-1-workbook/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/level-1-workbook-catalog.md, quickstart.md

**Tests**: Included. The constitution (Principle IV, Test-First) and plan require the new tests to be written and seen failing before the data change.

**Organization**: Grouped by user story. The feature is data-only: the only change under `src/` is the regenerated `src/content/catalog.json`. No new interface strings or dependencies.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: US1 or US2 (from spec.md)

## Phase 1: Setup

**Purpose**: Confirm the inputs and take a baseline before changing anything.

- [X] T001 Verify `audio-source/level-1/wb/` contains exactly the contiguous files `001.mp3`–`056.mp3` (56 files) and `docs/SOURCES.md` has 56 `level-1/wb` rows. If either differs, stop and report it before continuing. Then ask the owner to confirm, by listening and checking the printed workbook: track 1 is only a spoken title; Unit 1 starts at track 6; the starts of two other units match (for example Unit 4 at 18 and Unit 9 at 39); and the Workbook's unit numbers and titles match `docs/UNITS-DRAFT.md`. Do not start T008 until this is confirmed
- [X] T002 Run `npm run build:catalog` on the unmodified tree, confirm `git diff --exit-code src/content/catalog.json` is clean, and copy `src/content/catalog.json` to the session scratchpad as the baseline for T012

---

## Phase 2: Foundational

No blocking prerequisites beyond Phase 1 (no new dependencies, schema or code paths).

---

## Phase 3: User Story 1 - Practice with the Level 1 Workbook (Priority: P1) 🎯 MVP

**Goal**: The Level 1 Workbook is a live book with the Welcome Unit and Units 1–13, tracks 2–56 (track 1 hidden), playable, resumable and scannable like the other live books.

**Independent Test**: Home → Level 1 Workbook → Welcome Unit → Track 2 plays; Unit 13 lists 53–56; Continue returns to the track.

### Tests for User Story 1 (write first, confirm they FAIL)

- [X] T003 [P] [US1] Create `tests/unit/level1-workbook-catalog.test.ts`, modelled on `tests/unit/level3-catalog.test.ts`, for book id `level-1-workbook`:
  - live book with `type` `workbook`, `levelId` `level-1`, `title` "English in Action 1: Workbook", `titleTranslations.es` "English in Action 1: Cuaderno de ejercicios"
  - 14 units with `number` "0"–"13" and `id` `unit-N`, titled in order: Welcome Unit, The Classroom, The Family, At Home, What Are You Doing?, My City, Downtown, Clothing, Transportation, Daily Life, Food, Jobs, Health, Weekend Plans
  - track ranges 0: 2–5, 1: 6–9, 2: 10–13, 3: 14–17, 4: 18–22, 5: 23–26, 6: 27–29, 7: 30–34, 8: 35–38, 9: 39–40, 10: 41–44, 11: 45–48, 12: 49–52, 13: 53–56
  - 55 tracks, each in exactly one unit; no track label "1"; no unit with id `other-tracks`
  - every `file` matches `^level-1\/wb\/0\d\d\.mp3$` and exists under `audio-source/`
  - with `createCatalogApi`: `getTrack('level-1-workbook','unit-0','track-2')` and `('level-1-workbook','unit-13','track-56')` are defined; `('level-1-workbook','unit-0','track-1')` and `('level-1-workbook','unit-13','track-57')` are undefined
  - with `resolve` from `src/scan/resolve.ts`: "5" → `{unitId:'unit-0',trackId:'track-5'}`, "6" → `{unitId:'unit-1',trackId:'track-6'}`; "1" and "57" → undefined
- [X] T004 [P] [US2] In `tests/unit/coming-soon-catalog.test.ts`, remove `'level-1-workbook'` from `EXPECTED` and rename the first test to "are exactly the three unreleased books". Do not change `tests/unit/catalog.test.ts` or the component coming-soon tests: they use their own fixtures
- [X] T005 [P] [US1] Create `tests/e2e/level1-workbook.spec.ts`, modelled on `tests/e2e/level3.spec.ts`: go to `/`; click link `/English in Action 1: Workbook/`, then `/Unit 0: Welcome Unit/`, then `/Track 2/`; expect URL to match `/\/b\/level-1-workbook\/u\/unit-0\/t\/track-2$/`; click the button named exactly "Play"; go to `/`, click the `/continue/i` link and expect the same URL
- [X] T006 [US1] Run `npx vitest run tests/unit/level1-workbook-catalog.test.ts tests/unit/coming-soon-catalog.test.ts` and `npx playwright test level1-workbook`, and confirm all three FAIL: the unit tests because `level-1-workbook` is still a placeholder, the e2e test because the fixture has no such book yet
- [X] T007 [US1] Add a `level-1-workbook` book to `books` in `tests/fixtures/catalog.sample.json` (Playwright runs against this fixture, not the real catalogue): `levelId` `level-1`, `type` `workbook`, `title` "English in Action 1: Workbook", `titleTranslations.es` "English in Action 1: Cuaderno de ejercicios", one unit `{"id":"unit-0","number":"0","title":"Welcome Unit"}` with tracks `track-2` (label "2", file `sample/track-2.mp3`) and `track-3` (label "3", file `sample/track-1.mp3`). Place it after the `sample-workbook` entry. Leave `comingSoon` as is (it already has `level-1-student-book` and no `level-1-workbook`)

### Implementation for User Story 1

- [X] T008 [US1] In `docs/UNITS-DRAFT.md`, fill the "WB tracks (WB1)" column of the `## Level 1` table, rows 0 (Welcome) to 13, with `2-5`, `6-9`, `10-13`, `14-17`, `18-22`, `23-26`, `27-29`, `30-34`, `35-38`, `39-40`, `41-44`, `45-48`, `49-52`, `53-56`. Leave titles, pages and the "SB tracks (SB1)" column blank/untouched, so the Student Book stays "coming soon"
- [X] T009 [US1] Add `'1/wb': [1]` to the `OMITTED` map in `scripts/build-catalog.ts` so track 1 does not appear in an "Other tracks" unit
- [X] T010 [US1] Run `npm run build:catalog` to regenerate `src/content/catalog.json` (do not hand-edit it). Expected output: "5 books, 3 coming soon, 375 tracks"
- [X] T011 [US1] Run `npx vitest run tests/unit/level1-workbook-catalog.test.ts` and `npx playwright test level1-workbook` and confirm both pass. Also run `npx vitest run tests/unit/coming-soon-catalog.test.ts` and confirm it passes

**Checkpoint**: The Level 1 Workbook is live and independently testable.

---

## Phase 4: User Story 2 - Other books unaffected (Priority: P2)

**Goal**: Only the Level 1 Workbook changes state; the other three placeholders, all other books and learner progress are untouched.

**Independent Test**: Home still shows Level 1 Student Book, Level 3 Workbook and Level 4 Workbook greyed out; other books and Continue behave as before.

- [X] T012 [US2] Compare the regenerated `src/content/catalog.json` with the T002 baseline: the only differences must be `level-1-workbook` added to `books` and removed from `comingSoon`; every other book, level and placeholder entry is identical (FR-009, SC-004)
- [X] T013 [US2] Run `npm run check` and `npm run test:e2e`; fix any failure caused by this feature

**Checkpoint**: Both stories pass; other books unchanged.

---

## Phase 5: Polish & Cross-Cutting Concerns

- [X] T014 [P] Update `docs/TODO.md` section 1: add the Level 1 Workbook to "Live now" (Welcome Unit and Units 1–13, tracks 2–56; track 1 omitted); the remaining placeholders are three (Level 1 Student Book, Level 3 Workbook, Level 4 Workbook)
- [X] T015 [P] Run `curl -I https://audio.practiceenglish.net/level-1/wb/002.mp3` and the same for `056.mp3`. If either does not return success, tell the owner that `scripts/deploy-audio.sh` must run before the site is released (see `docs/DEPLOY.md`); do not deploy without the owner's go-ahead
- [ ] T016 Owner walk-through of `specs/010-level-1-workbook/quickstart.md` steps 3–4 with real audio, including that the scanner opens the right track from a workbook page

---

## Dependencies & Execution Order

- Phase 1 → Phase 3 → Phase 4 → Phase 5 (Phase 2 is empty).
- Within US1: T003, T004, T005 (parallel) → T006 (confirm failing) → T007, T008, T009 → T010 → T011.
- US2 depends on US1, because T010 regenerates the catalogue: T012 needs T002 and T010; T013 comes after T011. (T004 is a US2 test written with the US1 tests so it is seen failing.)
- T014 and T015 can run any time after T010. T016 comes last.

## Parallel Examples

```text
US1 tests:  T003 (tests/unit/level1-workbook-catalog.test.ts)
            T004 (tests/unit/coming-soon-catalog.test.ts)
            T005 (tests/e2e/level1-workbook.spec.ts)
US1 data:   T008 (docs/UNITS-DRAFT.md) + T009 (scripts/build-catalog.ts)
Polish:     T014 (docs/TODO.md) + T015 (audio host check)
```

US2 tasks run in order; none are parallel.

## Implementation Strategy

- **MVP**: Phase 1 + User Story 1 (T001–T011). This alone makes the book live.
- Then US2 to prove nothing else changed, then polish.
- Test-first: do not start T007–T010 until T006 shows all three tests failing.
- Release only after T015 confirms the audio is on the host.

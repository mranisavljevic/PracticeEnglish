---

description: "Task list for Student Book Naming and Single Book Title"
---

# Tasks: Student Book Naming and Single Book Title

**Input**: Design documents from `/specs/011-student-book-naming/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/book-naming-ui.md, quickstart.md

**Tests**: Required. Constitution Principle IV: write each test first and see it fail before implementing.

**Organization**: Grouped by user story. US1 (labels) lands before US2 (title line), because the label becomes the only translated description of the book type.

**Do not change**: the `textbook` type value, the `book.type.textbook` key, book ids, routes, `titleTranslations` data (catalogue, types, generator, fixtures), unit title translations, workbook labels, English book titles, CSS.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: US1 or US2

## Phase 1: Setup

- [ ] T001 Run `npm run check` from the repository root and confirm it passes before any edit, so later failures can be attributed to this feature

## Phase 2: Foundational

None. No shared infrastructure, data model or dependency changes.

---

## Phase 3: User Story 1 - The student book is called what its cover says (Priority: P1) 🎯 MVP

**Goal**: The type label on student books reads "Student Book" / "Libro del estudiante" / "Livre de l'élève".

**Independent Test**: Open the home screen in English, Spanish and French and read the label on every student book; workbook labels are unchanged.

### Tests for User Story 1 (write first, must fail)

- [ ] T002 [P] [US1] Create `tests/unit/book-type-labels.test.ts`, reading `src/locales/*.json` with `readdirSync`/`readFileSync` as `tests/unit/locale-parity.test.ts` does. Assert (a) `book.type.textbook` is exactly `Student Book` (en), `Libro del estudiante` (es), `Livre de l'élève` (fr, straight apostrophe U+0027); (b) `book.type.workbook` is exactly `Workbook`, `Cuaderno de ejercicios`, `Cahier d'exercices`; (c) no value in any locale file matches `/\btextbooks?\b|\blibros? de texto\b|\bmanuels?\b/i`. Keep the word boundaries: French `scan.chooseManually` ("Choisir manuellement") must pass
- [ ] T003 [P] [US1] In `tests/component/browse.test.tsx`, in the `Home` test change `getByText('Textbook')` to `getByText('Student Book')`. Add a test that renders `/`, selects `es` then `fr` in the `combobox` with `userEvent`, and asserts that within the link named `/Book A Textbook/` the label is `Libro del estudiante` then `Livre de l'élève`. Add `afterEach(() => localStorage.clear())` so the language choice does not leak into other tests ("Book A Textbook" is a fixture book title and stays)
- [ ] T004 [P] [US1] In `tests/e2e/responsive.spec.ts`, add one test per browser locale `en-US`, `es-MX`, `fr-FR` (a `test.describe` with `test.use({ locale })`, as the existing "French at 360px" block does) at viewport 360x740 on `/`. Expected label: `book.type.textbook` as a literal per locale (`Student Book`, `Libro del estudiante`, `Livre de l'élève`). Locate `.badge` elements with that exact text, assert at least one exists, and for each assert its bounding box lies inside its parent `.card` box and within 0..360 horizontally. Also assert `document.documentElement.scrollWidth <= clientWidth`. The e2e server uses `tests/fixtures/catalog.sample.json`, which has student books
- [ ] T005 [US1] Run `npx vitest run tests/unit/book-type-labels.test.ts tests/component/browse.test.tsx` and `npx playwright test responsive` and confirm the new assertions FAIL because the old labels are still shown (in `book-type-labels.test.ts`, the workbook assertions pass)

### Implementation for User Story 1

- [ ] T006 [P] [US1] In `src/locales/en.json` set `"book.type.textbook": "Student Book"`
- [ ] T007 [P] [US1] In `src/locales/es.json` set `"book.type.textbook": "Libro del estudiante"`
- [ ] T008 [P] [US1] In `src/locales/fr.json` set `"book.type.textbook": "Livre de l'élève"`
- [ ] T009 [US1] Re-run the commands from T005 and confirm they all pass

**Checkpoint**: US1 is complete and can ship on its own.

---

## Phase 4: User Story 2 - Each book shows one title (Priority: P2)

**Goal**: No translated book title under the English title on any tile or book page.

**Independent Test**: In Spanish, view the home screen, an available book's page, and a coming-soon book's tile and page; each shows the book title once. Unit title translations still appear.

### Tests for User Story 2 (write first, must fail)

- [ ] T010 [P] [US2] In `tests/component/language-switcher.test.tsx`, replace the test `shows English titles with the translation as secondary text` with two tests. (1) Home: render `/`, select `es`, assert `Book A Textbook` is present and `queryByText('Libro A')` is null. (2) Available book page: render `/b/book-a`, select `es`, assert the level-1 heading is `Book A Textbook`, `queryByText('Libro A')` is null, and the unit translation `Hola` is still present
- [ ] T011 [P] [US2] In `tests/component/coming-soon.test.tsx`: (1) rename `shows Próximamente and the Spanish title in Spanish` to `shows Próximamente and only the English title in Spanish`; assert `English in Action 1: Student Book` is present and `queryByText('English in Action 1: Libro del estudiante')` is null. (2) In the `Placeholder book URL` block, extend `shows the message in Spanish` to also assert the level-1 heading is `English in Action 1: Student Book` and the same translated title is absent
- [ ] T012 [US2] Run `npx vitest run tests/component/language-switcher.test.tsx tests/component/coming-soon.test.tsx` and confirm the new "absent" assertions FAIL

### Implementation for User Story 2

- [ ] T013 [P] [US2] In `src/components/BookCard.tsx`, delete the `translated` constant and the `card__secondary` span that renders it; change `const { t, lang } = useLocale()` to `const { t } = useLocale()`
- [ ] T014 [P] [US2] In `src/components/ComingSoonCard.tsx`, make the same deletion and `useLocale()` change as T013
- [ ] T015 [P] [US2] In `src/pages/Book.tsx`, delete `soonTranslated` and its `<p className="secondary">`, and delete `translated` and its `<p className="secondary">`. Keep `lang` and the unit list's `tr` translation. Keep the `.card__secondary, .secondary` rule in `src/styles/base.css`, which other screens use
- [ ] T016 [US2] Re-run the command from T012 and confirm it passes

**Checkpoint**: US1 and US2 both work.

---

## Phase 5: Polish & Cross-Cutting Concerns

- [ ] T017 Run `npm run check` and `npm run test:e2e`; both must pass
- [ ] T018 Run `npm run dev` and follow the manual steps in `specs/011-student-book-naming/quickstart.md` at 360px in English, Español and Français, including the coming-soon URL `/b/level-1-student-book` and the Continue resume check (FR-006)

---

## Dependencies & Execution Order

```text
T001 → US1 (T002-T004 → T005 → T006-T008 → T009)
     → US2 (T010-T011 → T012 → T013-T015 → T016)
     → T017 → T018
```

- US2 touches no file that US1 touches, but ships after US1 (spec priority).
- Within each story: tests, then see them fail, then implement, then see them pass.

## Parallel Opportunities

- US1 tests: T002, T003, T004
- US1 implementation: T006, T007, T008
- US2 tests: T010, T011
- US2 implementation: T013, T014, T015

## Implementation Strategy

- **MVP**: T001-T009 (US1). The app then uses the printed book name, and can be checked and shipped alone.
- **Increment**: T010-T016 (US2) removes the duplicate title line.
- Finish with T017-T018.

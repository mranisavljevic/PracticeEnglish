# Implementation Plan: Student Book Naming and Single Book Title

**Branch**: `011-student-book-naming` | **Date**: 2026-12-07 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/011-student-book-naming/spec.md`

## Summary

Change the `book.type.textbook` string in the three locale files to "Student Book" / "Libro del estudiante" / "Livre de l'élève", and stop rendering the translated book title in the four places that show it (available tile, coming-soon tile, available book page, coming-soon book page). The catalogue, its generator, types, ids, saved progress and analytics values do not change. Tests are written and seen failing first.

## Technical Context

**Language/Version**: TypeScript 6 (strict), React 19, Node >=22.12 (`.nvmrc` 22)

**Primary Dependencies**: Existing only. No new dependencies.

**Storage**: N/A. Static catalogue and localStorage progress are unchanged.

**Testing**: Vitest (unit/component, jsdom), Playwright (mobile viewport e2e against `tests/fixtures/catalog.sample.json`)

**Target Platform**: Mobile-first web app (Netlify)

**Project Type**: Single-project web SPA

**Performance Goals**: No change

**Constraints**: No horizontal scroll or clipped label at 360px; unit title translations still shown; `textbook` stays as the internal book type value

**Scale/Scope**: 3 strings, 3 components/pages (4 render sites), related tests

## Constitution Check

*GATE: passed before Phase 0; re-checked after Phase 1 with the same result.*

| Principle | Assessment |
|---|---|
| I. Mobile-First, Fast Access | Pass. Same taps to every track; tiles get shorter. |
| II. Multilingual by Default | Pass. Labels stay in translation resources, updated for all three languages. The English book title stays, so it still matches the printed book. |
| III. Resume | Pass. The `textbook` type value, ids and stored progress are unchanged. |
| IV. Test-First | Pass. New and updated tests are written first and seen failing. |
| V. Simplicity | Pass. String edits and deleted markup; nothing added. |
| Content constraints | Pass. No change to content, credit or data collection. |
| Translations for new text | Pass. All three languages updated. |

No violations.

## Project Structure

### Documentation (this feature)

```text
specs/011-student-book-naming/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── book-naming-ui.md
└── tasks.md             # created by /speckit-tasks
```

### Source Code (repository root)

```text
src/locales/{en,es,fr}.json                # book.type.textbook
src/components/BookCard.tsx                # remove translated title line
src/components/ComingSoonCard.tsx          # remove translated title line
src/pages/Book.tsx                         # remove both translated subtitles; keep unit translations

tests/unit/book-type-labels.test.ts        # new: exact labels, no "textbook"/"libro de texto"/"manuel"
tests/component/browse.test.tsx            # "Textbook" -> "Student Book"
tests/component/language-switcher.test.tsx # no translated book title; unit translation still shown
tests/component/coming-soon.test.tsx       # no translated title on tile or page
tests/e2e/responsive.spec.ts               # labels not clipped at 360px in en, es, fr
```

**Structure Decision**: Keep the single-project layout and edit existing files; one new unit test.

## Complexity Tracking

No constitution violations to justify.

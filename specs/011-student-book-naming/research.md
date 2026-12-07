# Research: Student Book Naming and Single Book Title

No NEEDS CLARIFICATION items. Decisions from reading the code:

## 1. How to remove the second title line

- **Decision**: Delete the rendering only (`BookCard`, `ComingSoonCard`, and both branches of `pages/Book.tsx`). Keep `titleTranslations` on books in the catalogue, types and generator.
- **Rationale**: Smallest change that meets FR-003. No catalogue regeneration, and tests can keep fixtures with a translated title to prove it is not shown.
- **Alternatives considered**: Removing the book `titleTranslations` data as well. This leaves no unused data, but touches the generator, `catalog.json`, types, fixtures and five catalogue tests for no visible difference. It can be a later cleanup.

## 2. Where the book type is named

- **Decision**: Change only the `book.type.textbook` value in `en.json`, `es.json` and `fr.json`.
- **Rationale**: `BookCard` is the only place that shows the type, and no other locale string says "textbook" or its equivalents. The Continue card and breadcrumbs show the English book title.
- **Alternatives considered**: Renaming the key or the `textbook` type value to `student-book`. Rejected: it would affect stored data shape and analytics continuity (FR-006).

## 3. Checking for forbidden words (FR-002)

- **Decision**: A unit test over all locale values with whole-word matching: `textbook`, `libro de texto`, `\bmanuels?\b`.
- **Rationale**: French `scan.chooseManually` is "Choisir manuellement", so a plain substring search for "manuel" would fail wrongly.
- **Alternatives considered**: Manual screen review only. Rejected by Principle IV.

## 4. Narrow screens

- **Decision**: No CSS change expected. Check the labels at 360px, the width the existing no-horizontal-scroll tests use.
- **Rationale**: The new labels are no longer than the existing "Cuaderno de ejercicios".
- **Note**: A comment in `tests/e2e/language.spec.ts` says the page is already about 360px wide at a 320px viewport. That predates this feature and is out of scope.

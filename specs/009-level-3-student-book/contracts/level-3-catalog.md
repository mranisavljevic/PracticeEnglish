# Contract: Level 3 Student Book in the catalogue

The only interface touched is `src/content/catalog.json` (schema unchanged).

- `books[]` contains `level-3-student-book` with units `unit-1` … `unit-14` (ranges in [data-model.md](../data-model.md)).
- `comingSoon[]` no longer contains `level-3-student-book`; it still contains `level-1-student-book`, `level-1-workbook`, `level-3-workbook`, `level-4-workbook`.
- Routes: `/b/level-3-student-book`, `/b/level-3-student-book/u/unit-N`, `/b/level-3-student-book/u/unit-N/t/track-M`.
- Scanner: a recognised track number resolves within the book's units; numbers outside 2–75 resolve to nothing.
- Existing books' entries are byte-identical before and after regeneration.

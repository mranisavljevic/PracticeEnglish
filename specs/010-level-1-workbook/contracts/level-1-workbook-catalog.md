# Contract: Level 1 Workbook in the catalogue

The only interface touched is `src/content/catalog.json` (schema unchanged).

- `books[]` contains `level-1-workbook` with units `unit-0` … `unit-13` (ranges in [data-model.md](../data-model.md)).
- `comingSoon[]` is exactly `level-1-student-book`, `level-3-workbook`, `level-4-workbook`.
- Routes: `/b/level-1-workbook`, `/b/level-1-workbook/u/unit-N`, `/b/level-1-workbook/u/unit-N/t/track-M`.
- Scanner: numbers 2–56 resolve within the book; any other number resolves to nothing.
- Existing books' entries are identical before and after regeneration.

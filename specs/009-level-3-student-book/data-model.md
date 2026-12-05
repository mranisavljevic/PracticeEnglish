# Data Model: Level 3 Student Book

No schema change. The book is an instance of the existing catalogue shapes (see `specs/001-audio-practice-site/contracts/catalog.schema.json`).

## Book
- `id`: `level-3-student-book`; `levelId`: `level-3`; `type`: `textbook`
- `title`: "English in Action 3: Student Book"; `titleTranslations.es`: "English in Action 3: Libro del estudiante"
- Moves from `comingSoon` to `books`. `level-3-workbook` stays in `comingSoon`.

## Unit (14)
`id` = `unit-N`, `number` = "N", `title` from `docs/UNITS-DRAFT.md`.

| Unit | Title | Tracks |
|---|---|---|
| 1 | The First Week | 2–5 |
| 2 | Life in the United States | 6–10 |
| 3 | Working and Saving | 11–13 |
| 4 | The States | 14–21 |
| 5 | Technology | 22–26 |
| 6 | A Healthy Lifestyle | 27–32 |
| 7 | Around the World | 33–36 |
| 8 | Moving | 37–43 |
| 9 | Natural Disasters | 44–48 |
| 10 | Wedding Plans | 49–54 |
| 11 | At Work | 55–58 |
| 12 | Working Parents | 59–64 |
| 13 | Crime | 65–69 |
| 14 | Careers | 70–75 |

## Track (74)
`id` = `track-N`, `label` = "N", `file` = `level-3/sb/NNN.mp3`.

## Validation rules
- Every track 2–75 appears in exactly one unit; track 1 appears in none.
- No `other-tracks` unit.
- Passes `validateCatalog` and the catalogue JSON schema.

## State
Progress/continue state stores `level-3-student-book` ids only after a learner plays a track; no migration.

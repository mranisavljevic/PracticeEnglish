# Data Model: Level 1 Workbook

No schema change (see `specs/001-audio-practice-site/contracts/catalog.schema.json`).

## Book
- `id`: `level-1-workbook`; `levelId`: `level-1`; `type`: `workbook`
- `title`: "English in Action 1: Workbook"; `titleTranslations.es`: "English in Action 1: Cuaderno de ejercicios"
- Moves from `comingSoon` to `books`.

## Unit (14)
`id` = `unit-N`, `number` = "N", `title` from `docs/UNITS-DRAFT.md`.

| Unit | Title | Tracks | Count |
|---|---|---|---|
| 0 | Welcome Unit | 2–5 | 4 |
| 1 | The Classroom | 6–9 | 4 |
| 2 | The Family | 10–13 | 4 |
| 3 | At Home | 14–17 | 4 |
| 4 | What Are You Doing? | 18–22 | 5 |
| 5 | My City | 23–26 | 4 |
| 6 | Downtown | 27–29 | 3 |
| 7 | Clothing | 30–34 | 5 |
| 8 | Transportation | 35–38 | 4 |
| 9 | Daily Life | 39–40 | 2 |
| 10 | Food | 41–44 | 4 |
| 11 | Jobs | 45–48 | 4 |
| 12 | Health | 49–52 | 4 |
| 13 | Weekend Plans | 53–56 | 4 |

## Track (55)
`id` = `track-N`, `label` = "N", `file` = `level-1/wb/NNN.mp3`.

## Validation rules
- Every track 2–56 appears in exactly one unit; track 1 appears in none.
- No `other-tracks` unit.
- Passes `validateCatalog` and the source check.

## State
No migration; progress stores `level-1-workbook` ids only after a learner plays a track.

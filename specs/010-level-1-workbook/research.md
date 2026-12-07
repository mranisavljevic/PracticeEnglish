# Research: Level 1 Workbook

No NEEDS CLARIFICATION remained. Findings:

## Decision 1: Release by data only
- **Decision**: Fill the Level 1 WB ranges in `docs/UNITS-DRAFT.md` and regenerate.
- **Rationale**: `scripts/catalog-generate.ts` makes each book live independently when its own range column is non-empty and its audio folder exists. A blank SB column keeps the Student Book in `comingSoon`.
- **Alternatives**: Hand-editing `catalog.json` (rejected: overwritten on regeneration).

## Decision 2: Welcome Unit
- **Decision**: Put `2-5` on the existing `0 (Welcome)` row and `6-9` on Unit 1.
- **Rationale**: The parser reads the leading digits, giving `unit-0`, as in Level 2. It displays as "Unit 0: Welcome Unit", the same as the live Level 2 books.
- **Alternatives**: A special label without "Unit 0" (rejected: UI and translation change outside the spec, and it would differ from Level 2).

## Decision 3: Track 1 and later files
- **Decision**: Add `'1/wb': [1]` to `OMITTED`. A test asserts there is no `other-tracks` unit.
- **Rationale**: Unmapped files otherwise appear under "Other tracks". Files are contiguous 001–056, so nothing trails today; the test makes a later addition fail visibly.
- **Alternatives**: A generator option to ignore trailing files (rejected: code for a case that does not exist).

## Decision 4: End-to-end coverage
- **Decision**: Add a `level-1-workbook` book with sample audio to `tests/fixtures/catalog.sample.json`.
- **Rationale**: Playwright runs against that fixture, not the real catalogue. Real ranges are covered by the unit test.
- **Alternatives**: Run e2e on the real catalogue (rejected: needs the git-ignored audio).

## Decision 5: Hosting, attribution, scanner, resume
- **Decision**: No code change. Confirm the `level-1/wb` files are on the audio host before releasing.
- **Rationale**: `docs/SOURCES.md` already has the 56 rows; `src/scan/resolve.ts` and progress read `books` generically.

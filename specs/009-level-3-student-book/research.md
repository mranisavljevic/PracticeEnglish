# Research: Level 3 Student Book

No NEEDS CLARIFICATION remained in the spec. Findings:

## Decision 1: Release by data only
- **Decision**: Fill Level 3 SB ranges in `docs/UNITS-DRAFT.md` and regenerate the catalogue.
- **Rationale**: `scripts/catalog-generate.ts` makes a book live iff its range column is non-empty and `audio-source/level-3/sb` exists (Level 4 was released this way in 006). Placeholders live in a separate `comingSoon` array, so removing the book from it needs no code.
- **Alternatives**: Hand-editing `catalog.json` (rejected: regenerated, would be overwritten); a per-book "live" flag (rejected: second source of truth).

## Decision 2: Deriving ranges from first tracks
- **Decision**: End of unit N = first track of N+1 minus one; unit 14 ends at 75.
- **Rationale**: Matches the spec's rule and how Levels 2/4 were mapped. Local files are contiguous 001–075, so every range is fully populated and no unit is empty.
- **Alternatives**: Listing explicit tracks only for those present (equivalent today, noisier).

## Decision 3: Track 1 and trailing files
- **Decision**: Add `'3/sb': [1]` to `OMITTED`. Guard against future trailing files with a test rather than generator logic.
- **Rationale**: Generator puts unmapped tracks in "Other tracks" unless omitted. No file exists beyond 75 now, so the spec's "hidden beyond the end" holds; the test makes a violation visible.
- **Alternatives**: Add an "ignore tracks beyond last range" generator option (rejected: more code for a case that does not exist; would also change Level 2/4 behaviour unless gated).

## Decision 4: Audio hosting and attribution
- **Decision**: No change. `docs/SOURCES.md` already has 75 `level-3/sb` rows; deploy follows `docs/DEPLOY.md` (`scripts/deploy-audio.sh`). Confirm the Level 3 SB files are on the audio host before releasing the site.
- **Rationale**: FR-009 satisfied by existing attribution.

## Decision 5: Scanner and resume
- **Decision**: No change. Scanner resolution and resume read `books` generically; a unit test with Level 3 ids verifies resolution.

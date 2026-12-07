# Feature Specification: Level 3 Student Book

**Feature Branch**: `009-level-3-student-book`

**Created**: 2026-12-05

**Status**: Draft

**Input**: User description: "I've collected the audio file breakdown for the student book for level 3. I took a photo of my notebook which shows the unit number along with the starting audio file. The last chapter shows the start and end range, in case there are unused outro files or something beyond that."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Practice with the Level 3 Student Book (Priority: P1)

A learner who owns the Level 3 Student Book opens the site, finds the Level 3 Student Book alongside the other live books, browses its units, and plays the audio tracks for each unit just as they do for Level 2 and Level 4.

**Why this priority**: This is the only piece that delivers new audio content.

**Independent Test**: Open the home page, open the Level 3 Student Book, open any unit, and play its tracks.

**Acceptance Scenarios**:

1. **Given** the home page, **When** a learner looks at the available books, **Then** the Level 3 Student Book appears as a normal, selectable book instead of a greyed-out "coming soon" tile.
2. **Given** the Level 3 Student Book, **When** the learner opens it, **Then** they see one unit per chapter (Units 1–14, titled as in the book's contents), each listing its audio tracks.
3. **Given** unit N, **When** the learner views it, **Then** it lists exactly the tracks from that unit's first track up to the track before the next unit's first track, using the mapping below.
4. **Given** the final unit, **When** the learner views it, **Then** it lists only the tracks within its stated start–end range; any files beyond the end of that range (unused outro or extra files) are not shown in any unit.
5. **Given** any track before unit 1's first track (e.g. a spoken title or intro), **When** the learner browses the book, **Then** it is not shown in any unit.
6. **Given** a learner scans a Level 3 page with the existing track-number scanner, **When** a track number is recognized, **Then** it resolves to the correct Level 3 unit and track.

**Unit → first track mapping (Level 3 Student Book)**:

Taken from the owner's notebook photo ("EIA 3"). Track 1 is before unit 1 and is not shown (assumed to be a spoken title/intro).

| Unit | First track | Unit | First track |
|------|-------------|------|-------------|
| 1 | 2 | 8 | 37 |
| 2 | 6 | 9 | 44 |
| 3 | 11 | 10 | 49 |
| 4 | 14 | 11 | 55 |
| 5 | 22 | 12 | 59 |
| 6 | 27 | 13 | 65 |
| 7 | 33 | 14 | 70 (range 70–75) |

---

### User Story 2 - Other books unaffected (Priority: P2)

A learner using any other book sees no change, and the remaining "coming soon" tiles (Level 1 books, Level 3 Workbook, Level 4 Workbook) stay greyed out.

**Why this priority**: Protects existing behavior while releasing one book.

**Independent Test**: Open the home page and confirm other live books behave as before and the other placeholders are unchanged.

**Acceptance Scenarios**:

1. **Given** the home page, **When** it loads, **Then** only the Level 3 Student Book changes from placeholder to live; every other book's state is unchanged.
2. **Given** existing learner progress and "continue" state, **When** the release goes live, **Then** it is preserved.

### Edge Cases

- Track 1 (before unit 1) is never shown. The final unit's range ends at track 75, which is also the last local file, so no trailing files are currently excluded; any file added later beyond 75 stays hidden.
- If the numbers printed in the book differ from the audio file numbers, units would map to wrong tracks; the mapping is assumed to use audio file numbers (see Assumptions).
- A unit with no existing tracks is never shown, and a gap in file numbering lists only tracks that exist.
- A scanned track number outside every unit's range resolves to nothing and must not crash or mis-resolve.
- Existing Level 2 and Level 4 books, progress and links remain unchanged.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The site MUST offer the Level 3 Student Book as a live book with one unit per chapter (Units 1–14), built from the unit-to-first-track mapping above.
- **FR-002**: Each unit MUST contain all existing tracks from its first track up to (but excluding) the next unit's first track.
- **FR-003**: The final unit MUST contain only tracks within its stated start–end range; tracks beyond the end MUST NOT appear in any unit. Currently no such files exist (the last file is 075); a unit test fails if one is added without being excluded (via `OMITTED`), so it can never silently appear.
- **FR-004**: Tracks before unit 1's first track MUST NOT be exposed in any unit.
- **FR-005**: Every exposed track MUST appear in exactly one unit.
- **FR-006**: Level 3 Student Book tracks MUST be playable, resumable and scannable the same way as other live books.
- **FR-007**: Units MUST be titled "Unit N: Title" using the titles in `docs/UNITS-DRAFT.md`, with the same treatment as Levels 2 and 4 (English unit titles shown in all supported languages).
- **FR-008**: The Level 3 Student Book MUST no longer appear as a "coming soon" placeholder; the Level 3 Workbook placeholder MUST remain.
- **FR-009**: Level 3 audio MUST be documented and attributed consistently with other books.
- **FR-010**: Existing live books and learner progress MUST be unaffected.

### Key Entities

- **Book**: The Level 3 Student Book, moving from *coming soon* to *live*.
- **Unit**: A chapter defined by its first track number (the last also by an end track).
- **Track**: One audio file belonging to exactly one unit, or to none if outside all ranges.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A learner can go from the home page to playing any Level 3 unit's first track in 3 taps/clicks or fewer.
- **SC-002**: 100% of Level 3 Student Book tracks inside the mapped ranges appear in exactly one unit, and 0 tracks outside them appear.
- **SC-003**: All 14 units appear, each with at least one track.
- **SC-004**: All other books and learner progress are unchanged after release.

## Assumptions

- Mapping numbers come from the owner's notebook and refer to audio file numbers (e.g. `007.mp3` is track 7); this matches how Level 2 and Level 4 were done.
- Level 3 Student Book audio (tracks 001–075) is already present locally and follows the same hosting process as other books.
- Unit titles and page numbers come from `docs/UNITS-DRAFT.md` (Level 3, units 1–14, no Welcome Unit).
- The Level 3 Workbook is out of scope and stays "coming soon".

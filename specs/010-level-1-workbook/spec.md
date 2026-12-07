# Feature Specification: Level 1 Workbook

**Feature Branch**: `010-level-1-workbook`

**Created**: 2026-12-07

**Status**: Draft

**Input**: User description: "I've captured the starting audio track for each unit in the level 1 workbook. The photo containing the unit number next to the starting track is here: IMG_2582.heic. For the last unit I added the full range in case there are extra audio files not associated with any unit."

## Clarifications

### Session 2026-12-07

- Q: Do tracks 2–9 all belong to Unit 1, or do some of the first ones belong to a Welcome Unit? → A: Welcome Unit is tracks 2–5; Unit 1 is tracks 6–9.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Practice with the Level 1 Workbook (Priority: P1)

A learner who owns the Level 1 Workbook opens the site, finds the Level 1 Workbook, browses its units, and plays the audio tracks for each unit as they do for the other live books.

**Why this priority**: This is the only piece that delivers new audio content.

**Independent Test**: Open the home page, open the Level 1 Workbook, open any unit, and play its tracks.

**Acceptance Scenarios**:

1. **Given** the home page, **When** a learner looks at the available books, **Then** the Level 1 Workbook appears as a selectable book instead of a greyed-out "coming soon" tile.
2. **Given** the Level 1 Workbook, **When** the learner opens it, **Then** they see the Welcome Unit and Units 1–13, titled as in the book's contents, each listing its audio tracks.
3. **Given** any unit, **When** the learner views it, **Then** it lists exactly the tracks shown for that unit in the table below.
4. **Given** the Level 1 Workbook, **When** the learner browses it, **Then** track 1 does not appear anywhere, and there is no "Other tracks" group.
5. **Given** a learner scans a Level 1 Workbook page with the existing track-number scanner, **When** a track number is recognized, **Then** it resolves to the correct unit and track.

**Unit → tracks (Level 1 Workbook)**

First tracks come from the owner's notebook photo ("EIA WB 1"); each unit ends just before the next one starts, and Unit 13's end (56) is as written. The notebook starts Unit 1 at track 2; the owner has since split that run into the Welcome Unit (2–5) and Unit 1 (6–9).

| Unit | Title | Tracks | Unit | Title | Tracks |
|------|-------|--------|------|-------|--------|
| 0 (Welcome) | Welcome Unit | 2–5 | 7 | Clothing | 30–34 |
| 1 | The Classroom | 6–9 | 8 | Transportation | 35–38 |
| 2 | The Family | 10–13 | 9 | Daily Life | 39–40 |
| 3 | At Home | 14–17 | 10 | Food | 41–44 |
| 4 | What Are You Doing? | 18–22 | 11 | Jobs | 45–48 |
| 5 | My City | 23–26 | 12 | Health | 49–52 |
| 6 | Downtown | 27–29 | 13 | Weekend Plans | 53–56 |

---

### User Story 2 - Other books unaffected (Priority: P2)

A learner using any other book sees no change, and the other "coming soon" tiles (Level 1 Student Book, Level 3 Workbook, Level 4 Workbook) stay greyed out.

**Why this priority**: Protects existing behavior while releasing one book.

**Independent Test**: Open the home page and confirm other live books and placeholders behave as before.

**Acceptance Scenarios**:

1. **Given** the home page, **When** it loads, **Then** only the Level 1 Workbook has changed from placeholder to live.
2. **Given** existing learner progress and "continue" state, **When** the release goes live, **Then** it is preserved.

### Edge Cases

- Unit 13 ends at track 56, which is also the highest audio file, so no trailing files are excluded today. A file added later beyond 56 must not appear without a deliberate decision.
- A scanned track number outside every unit's range (1, or above 56) resolves to nothing, without an error or a wrong match.
- Level 1 has no live Student Book yet: opening Level 1 must offer the Workbook while the Student Book remains "coming soon".

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The site MUST offer the Level 1 Workbook as a live book with a Welcome Unit and Units 1–13.
- **FR-002**: Each unit MUST contain exactly the tracks listed in the unit table above.
- **FR-003**: Track 1 and any track above 56 MUST NOT appear in any unit or in an "Other tracks" group.
- **FR-004**: Every exposed track MUST appear in exactly one unit.
- **FR-005**: Level 1 Workbook tracks MUST be playable, resumable and scannable the same way as other live books.
- **FR-006**: Units MUST be titled with the Level 1 titles in `docs/UNITS-DRAFT.md`, treated the same way as unit titles in other live books.
- **FR-007**: The Level 1 Workbook MUST no longer appear as "coming soon"; all other placeholders MUST remain.
- **FR-008**: Level 1 Workbook audio MUST be credited and documented consistently with other books.
- **FR-009**: Existing live books and learner progress MUST be unaffected.

### Key Entities

- **Book**: The Level 1 Workbook, moving from *coming soon* to *live*.
- **Unit**: A numbered chapter covering a continuous run of tracks.
- **Track**: One audio file belonging to exactly one unit, or to none if outside all ranges.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A learner can go from the home page to the player for any Level 1 Workbook unit's first track in 3 taps or fewer, not counting scrolling, and then start it with one press of Play.
- **SC-002**: All 55 tracks (2–56) appear in exactly one unit, and no other tracks appear.
- **SC-003**: All 14 units (Welcome Unit and Units 1–13) appear, each with the number of tracks shown in the table.
- **SC-004**: All other books and learner progress are unchanged after release.

## Assumptions

- The notebook numbers are audio file numbers (`007.mp3` is track 7), as for previous books.
- The Workbook uses the same unit numbering and titles as the Level 1 Student Book.
- Track 1 is a spoken title or intro, as in other books (not verified by listening).
- Audio for tracks 001–056 is already present locally, with source rows recorded, and follows the same hosting process as other books.
- The Level 1 Student Book is out of scope and stays "coming soon".

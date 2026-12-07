# Feature Specification: Student Book Naming and Single Book Title

**Feature Branch**: `011-student-book-naming`

**Created**: 2026-12-07

**Status**: Draft

**Input**: User description: "Let's remove the redundant secondary Level/Book title in the Spanish translation. There is a translated book title, but since we have that blue chip that says \"student book\" or \"workbook\" that second line is unnecessary. I think, though, that we should also make sure that for the student book we always call it a \"student book\" instead of \"textbook\", so that it matches the printed name. That includes in the translations."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - The student book is called what its cover says (Priority: P1)

A learner holding the printed *Student Book* looks for it in the app. The blue type label on the book uses that same name, in the learner's language, instead of "Textbook".

**Why this priority**: It lets learners match the app to the physical book. It also has to be in place before the second title line is removed, because the label then becomes the only translated description of the book type.

**Independent Test**: Open the home screen in each supported language and read the type label on every student book.

**Acceptance Scenarios**:

1. **Given** the app is in English, **When** the learner views a student book on the home screen, **Then** its type label reads "Student Book".
2. **Given** the app is in Spanish, **When** the learner views a student book, **Then** its type label reads "Libro del estudiante".
3. **Given** the app is in French, **When** the learner views a student book, **Then** its type label reads "Livre de l'élève".
4. **Given** any supported language, **When** the learner views a workbook, **Then** its type label is unchanged.

---

### User Story 2 - Each book shows one title (Priority: P2)

A Spanish-speaking learner sees each book's printed English title once, with the translated type label, and no translated copy of the title underneath.

**Why this priority**: It removes repetition and saves space on narrow screens, but nothing is blocked without it.

**Independent Test**: Switch to Spanish, then view the home screen, an available book's page, and a coming-soon book's tile and page.

**Acceptance Scenarios**:

1. **Given** the app is in Spanish, **When** the learner views the home screen, **Then** each available book shows its type label and English title, with no second title line.
2. **Given** the app is in Spanish, **When** the learner views a coming-soon book on the home screen, **Then** it shows the "coming soon" label and English title, with no second title line.
3. **Given** the app is in Spanish, **When** the learner opens the page of an available or coming-soon book, **Then** only the English title appears as the heading, with no translated subtitle.

---

### Edge Cases

- Coming-soon tiles and book pages have no type label. After this change they name the book type only in the printed English title.
- The longer type labels must fit on a narrow phone screen without clipping or sideways scrolling.
- A learner with saved progress in a student book can still resume it.
- Secondary translations of anything other than book titles (such as unit titles, where present) are not affected.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Wherever the app names the student book type to a learner, it MUST use "Student Book" in English, "Libro del estudiante" in Spanish and "Livre de l'élève" in French.
- **FR-002**: No learner-facing text in any supported language may call the student book a "textbook" or its translated equivalent ("libro de texto", "manuel").
- **FR-003**: The app MUST NOT show a translated book title beneath the printed English title, for either book type, on home screen tiles (available and coming soon) or on book pages (available and coming soon), in any language.
- **FR-004**: Printed English book titles MUST remain unchanged.
- **FR-005**: Workbook type labels MUST remain unchanged.
- **FR-006**: Saved progress, existing links to books and tracks, and the continuity of usage statistics MUST NOT be affected.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In all 3 supported languages, 100% of student book type labels use the names in FR-001.
- **SC-002**: A review of every screen in all 3 languages finds zero uses of "textbook", "libro de texto" or "manuel".
- **SC-003**: Every book tile and book page shows its book title exactly once.
- **SC-004**: Learners reach any track in the same number of taps as before.

## Assumptions

- The change applies to what learners see. Internal names for the book type may keep saying "textbook", which keeps saved progress and usage statistics consistent.
- "Livre de l'élève" is the French equivalent of "Student Book".
- The second title line is removed from book pages and coming-soon tiles too, and no new type labels are added to those places.
- Showing the English title alone satisfies the constitution's rule that book titles stay recognizable.
- Project documents that use "textbook" as a book type (including the constitution) are not learner-facing and are out of scope.

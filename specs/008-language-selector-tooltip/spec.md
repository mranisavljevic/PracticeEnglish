# Feature Specification: Language Selector Tooltip

**Feature Branch**: `008-language-selector-tooltip`

**Created**: 2026-12-01

**Status**: Draft

**Input**: User description: "Add a tooltip to the main page pointing out that the site's language can be changed by using the language selector."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Discover the language selector (Priority: P1)

A learner opens the main page for the first time. A small tooltip points at the language selector and tells them the site's language can be changed there. The learner reads it, understands they can switch language, and either uses the selector or dismisses the tooltip.

**Why this priority**: This is the whole feature. Learners who don't read the default language may never notice the selector, so a visible pointer removes that barrier.

**Independent Test**: Load the main page in a fresh browser session and confirm a tooltip visibly points at the language selector with a message about changing the language.

**Acceptance Scenarios**:

1. **Given** a first-time visitor on the main page, **When** the page loads, **Then** a tooltip is shown next to the language selector explaining that the language can be changed there.
2. **Given** the tooltip is visible, **When** the learner dismisses it, **Then** it disappears and does not obstruct any other content or controls.
3. **Given** the tooltip is visible, **When** the learner opens the language selector and picks a language, **Then** the tooltip disappears and the interface switches language as usual.
4. **Given** the tooltip is visible, **When** the learner takes no action, **Then** the tooltip stays visible and never blocks interaction with the rest of the page.

---

### User Story 2 - Tooltip is not repeated once seen (Priority: P2)

A learner who has already seen and dismissed the tooltip (or used the selector) does not see it again on later visits, so it doesn't become an annoyance.

**Why this priority**: Prevents nagging returning users; secondary to the discovery itself.

**Independent Test**: Dismiss the tooltip, reload the page, and confirm it no longer appears.

**Acceptance Scenarios**:

1. **Given** the learner previously dismissed the tooltip, **When** they return to the main page, **Then** the tooltip is not shown.
2. **Given** the learner previously chose a language with the selector, **When** they return, **Then** the tooltip is not shown.

---

### User Story 3 - Tooltip message cycles through languages (Priority: P3)

The tooltip message rotates through every supported language (English, Spanish, French) every 5 seconds, so a learner who landed on a page in a language they can't read still sees the hint in one they can. The tooltip remains available to keyboard and assistive-technology users.

**Why this priority**: The tooltip is only useful if the learner can read it; this removes the problem of the page being in the wrong language. Builds on the core behavior.

**Independent Test**: Leave the main page open with the tooltip visible and confirm the message changes language every 5 seconds through all supported languages and loops; navigate with keyboard only and confirm the tooltip can be dismissed and is announced.

**Acceptance Scenarios**:

1. **Given** the tooltip is visible, **When** 5 seconds pass, **Then** its message switches to the next supported language, and after the last language returns to the first, indefinitely until dismissed.
2. **Given** the page is in any language, **When** the tooltip first appears, **Then** it starts with the page's active language so it matches the interface.
3. **Given** the message is changing, **When** it switches, **Then** the switch does not shift the page layout or move the tooltip away from the selector.
4. **Given** a keyboard or screen-reader user, **When** the tooltip appears, **Then** its message is reachable and it can be dismissed without a mouse, and constant rotation does not repeatedly interrupt a screen reader.
5. **Given** a visitor prefers reduced motion, **When** the message switches, **Then** it changes without animated transitions.

---

### Edge Cases

- Small phone screens: the tooltip must remain fully visible, not clipped, and not cover the selector it points at.
- Languages with longer text (e.g., French or Spanish): every language's message must fit without overflow, and the tooltip size must not jump as the message rotates.
- Learner is mid-read when the message switches: 5 seconds gives time for a short sentence; the hint keeps looping so they can wait for their language.
- Visitor with no ability to remember a dismissal (storage unavailable): the tooltip may reappear each visit but must still be dismissible and harmless.
- Tooltip is only for the main page; it must not appear on book, unit, or track screens.
- Visitor's language was auto-detected as non-English: the tooltip still appears (they haven't chosen it explicitly), starting in that language.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The main page MUST show a tooltip that visually points at the language selector and states that the site's language can be changed using it.
- **FR-002**: The tooltip MUST be shown to visitors who have not previously dismissed it or used the language selector. A previously saved language choice counts as having used the selector.
- **FR-003**: Learners MUST be able to dismiss the tooltip with a clear control, including via keyboard.
- **FR-004**: The tooltip MUST disappear when the learner uses the language selector to change language.
- **FR-005**: Once dismissed or acted on, the tooltip MUST NOT reappear on later visits on the same device/browser.
- **FR-006**: The tooltip text MUST be provided in every supported interface language.
- **FR-006a**: While visible, the tooltip MUST automatically rotate its message through all supported languages every 5 seconds, looping continuously, starting with the active interface language.
- **FR-006b**: Rotating the message MUST NOT move or resize the tooltip, and MUST NOT change the interface language of the rest of the page.
- **FR-006c**: Rotation MUST be gentle for assistive technologies (only the currently visible message is exposed, with no live-region announcements on each switch) and respect reduced-motion preferences.
- **FR-007**: The tooltip MUST NOT block or overlap the language selector or other interactive controls, on desktop and mobile screen sizes.
- **FR-008**: The tooltip MUST be exposed to assistive technologies and MUST NOT trap keyboard focus.
- **FR-009**: The tooltip MUST appear only on the main page.

### Key Entities

- **Tooltip dismissal state**: Whether this visitor has already seen/dismissed the tooltip or used the selector; remembered per device/browser, no personal data.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of first-time visitors see the tooltip on the main page without scrolling or interaction.
- **SC-002**: A learner can dismiss the tooltip in a single action (one click, tap, or key press).
- **SC-003**: After dismissal or language change, the tooltip is shown 0 times on subsequent visits from the same browser.
- **SC-004**: The tooltip text is fully readable, with no clipping, in all three supported languages on screens as narrow as 320px wide.
- **SC-006**: Within 10 seconds of the tooltip appearing, a visitor has seen the message in every supported language.
- **SC-005**: Tooltip adds no blocked interactions: every control on the main page remains usable while it is visible.

## Assumptions

- The language selector already exists on the main page and supports English, Spanish, and French.
- "Tooltip" means a small, dismissible callout anchored to the selector, shown automatically rather than only on hover, since hover isn't available on touch devices and the goal is discovery.
- Dismissal is remembered locally on the device; it is not synced across devices and involves no personal data.
- The rotation interval is 5 seconds (of the 5–10 seconds suggested); it can be tuned during planning. Each language's message is shown once per cycle in a fixed order.
- Tooltip wording is short and friendly (e.g., "You can change the language here"); final copy and translations will be set during planning.
- Out of scope: tooltips on other screens, guided tours, and changes to the selector itself.

---

description: "Task list for Language Selector Tooltip"
---

# Tasks: Language Selector Tooltip

**Input**: Design documents from `/specs/008-language-selector-tooltip/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui-contract.md, quickstart.md

**Tests**: Included — Constitution IV (Test-First) requires component and e2e tests written first and seen failing.

**Organization**: Grouped by user story. All three stories extend one component (`src/components/LanguageTooltip.tsx`), so stories are built in priority order rather than in parallel.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story (US1, US2, US3)

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Translation strings and styles shared by every story. No new dependencies.

- [ ] T001 [P] Add `langTip.message` ("You can change the language here") and `langTip.dismiss` (e.g. "Dismiss language tip") to `src/locales/en.json`
- [ ] T002 [P] Add `langTip.message` ("Puedes cambiar el idioma aquí") and `langTip.dismiss` (Spanish label) to `src/locales/es.json`
- [ ] T003 [P] Add `langTip.message` ("Vous pouvez changer la langue ici") and `langTip.dismiss` (French label) to `src/locales/fr.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Mount point for the tooltip, required by every story.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Wrap `LanguageSwitcher` in a relatively positioned wrapper in the header of `src/components/Layout.tsx` and add a render slot for `<LanguageTooltip />` that is only rendered when `pathname === '/'` (component may be a stub returning null until T008)
- [ ] T005 Verify `npm run check` still passes (locale-parity test covers T001–T003)

**Checkpoint**: Foundation ready — user story work can begin

---

## Phase 3: User Story 1 - Discover the language selector (Priority: P1) 🎯 MVP

**Goal**: First-time visitors see a callout under the language selector on the home page, can dismiss it, and it disappears when they change language.

**Independent Test**: Load `/` with empty storage → tooltip appears under the selector in the page language; click × → gone; with fresh storage pick a language → gone; open a book/unit/track URL → no tooltip.

### Tests for User Story 1 (write first, confirm they FAIL) ⚠️

- [ ] T006 [P] [US1] Create `tests/component/language-tooltip.test.tsx` with tests: visible on `/` with empty storage showing the active-language message; not rendered on non-home routes; close button hides it; Escape inside the tooltip hides it; changing language hides it; choosing the already-active language also hides it and writes the flag; tooltip has `role="note"`, no `aria-live`, and close button has a label
- [ ] T007 [P] [US1] Extend `tests/e2e/language.spec.ts` with a mobile-viewport scenario: tooltip visible on first load, does not overlap `.lang-switcher`, × dismisses it, selecting a language dismisses it

### Implementation for User Story 1

- [ ] T008 [US1] Implement `src/components/LanguageTooltip.tsx`: renders `<div class="lang-tip" role="note" data-testid="lang-tip">` with the active-language message (`<p lang>`) and a `<button type="button" class="lang-tip__close" aria-label={t('langTip.dismiss')}>×</button>`; local `visible` state; close button and Escape (keydown inside tooltip) hide it; a `useEffect` listens for `change` on `document` and hides when `event.target` is inside `.lang-switcher` (covers a new language and re-selecting the current one; no change to `LanguageSwitcher`); no focus management or live region
- [ ] T009 [US1] Add `.lang-tip`, `.lang-tip__msg`, `.lang-tip__close` and the upward caret styles to `src/styles/base.css`: absolutely positioned below and right-aligned to the selector wrapper, `max-width: min(18rem, calc(100vw - 2rem))`, never overlapping `.lang-switcher`, readable at 320px
- [ ] T010 [US1] Run T006/T007 tests and confirm they pass

**Checkpoint**: User Story 1 is functional and testable independently (MVP)

---

## Phase 4: User Story 2 - Tooltip is not repeated once seen (Priority: P2)

**Goal**: Dismissal or selector use is remembered per browser; storage failure degrades gracefully.

**Independent Test**: Dismiss the tooltip, reload → hidden. Change language, reload → hidden. Block storage → tooltip shows and is dismissible without errors.

### Tests for User Story 2 (write first, confirm they FAIL) ⚠️

- [ ] T011 [P] [US2] Add to `tests/component/language-tooltip.test.tsx`: dismiss writes `pe.langTip.dismissed = "1"`; language change writes the flag; choosing the already-active language writes the flag; not rendered when the flag is `"1"`; not rendered when `pe.lang` is already saved; renders and dismisses without throwing when storage is unavailable
- [ ] T012 [P] [US2] Extend `tests/e2e/language.spec.ts`: dismiss then reload → tooltip absent; choose language then reload → tooltip absent; re-select the current language then reload → tooltip absent

### Implementation for User Story 2

- [ ] T013 [US2] In `src/components/LanguageTooltip.tsx`, use the existing `safeStorage` wrapper: initial visibility = not (`pe.langTip.dismissed === "1"` or `pe.lang` saved); write `pe.langTip.dismissed = "1"` on dismiss, Escape, and any selector `change` event (navigating away only unmounts, does not write)
- [ ] T014 [US2] Run T011/T012 tests and confirm they pass

**Checkpoint**: User Stories 1 and 2 both work independently

---

## Phase 5: User Story 3 - Tooltip message cycles through languages (Priority: P3)

**Goal**: The message rotates through all supported languages every 5 seconds with no layout shift, quiet for assistive tech, and no animation under reduced motion.

**Independent Test**: With the tooltip visible, the message changes language every 5 s through en → es → fr → en…, starting with the interface language; box size and position never change; no fade when reduced motion is enabled.

### Tests for User Story 3 (write first, confirm they FAIL) ⚠️

- [ ] T015 [P] [US3] Add to `tests/component/language-tooltip.test.tsx` (Vitest fake timers): one `<p>` per `getLocales()` entry each with its own `lang`; exactly one active at a time; advancing 5 000 ms moves to the next locale and wraps to the first; rotation starts at the active interface language; inactive messages are `aria-hidden`; interval cleared on dismiss and unmount; rotation does not change the interface language; the accessible content of the tooltip (excluding `aria-hidden` nodes) contains exactly one message, matching the active language, and updates to the next language after 5 000 ms
- [ ] T016 [P] [US3] Extend `tests/e2e/language.spec.ts`: after 5 s and 10 s the visible message changes language, and the tooltip's bounding box is identical across rotations; all three messages seen within 10 s (SC-006)

### Implementation for User Story 3

- [ ] T017 [US3] In `src/components/LanguageTooltip.tsx`, render one message `<p lang={code}>` per `getLocales()` entry, reading each message from `dictionaries[code]` (see research D4); track `activeIndex` starting at the active interface language; add a named constant `ROTATION_MS = 5000` and a `useEffect` `setInterval` advancing the index modulo locale count, cleared on dismiss/unmount; mark inactive messages `aria-hidden="true"` and toggle an `is-active` class
- [ ] T018 [US3] In `src/styles/base.css`, stack all `.lang-tip__msg` elements in one CSS grid cell so the box sizes to the longest message, hide inactive ones with `visibility: hidden`, and add the fade transition only inside `@media (prefers-reduced-motion: no-preference)`
- [ ] T019 [US3] Run T015/T016 tests and confirm they pass

**Checkpoint**: All user stories independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

- [ ] T020 [P] Add a 320px-wide scenario to `tests/e2e/language.spec.ts` (or `tests/e2e/responsive.spec.ts`) that loads `/` with empty storage in each of en, es and fr and asserts the tooltip's bounding box lies within the viewport, does not intersect `.lang-switcher`, and the message is not clipped (`scrollWidth <= clientWidth`). The manual check in `quickstart.md` scenario 6 is a supplement, not a substitute
- [ ] T021 Run `npm run check` and `npm run test:e2e`; fix any lint, type or test failures
- [ ] T022 Walk through all manual scenarios in `specs/008-language-selector-tooltip/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; T001–T003 run in parallel
- **Foundational (Phase 2)**: Depends on Phase 1 — blocks all stories
- **US1 (Phase 3)** → **US2 (Phase 4)** → **US3 (Phase 5)**: sequential, because all three modify `LanguageTooltip.tsx`, `base.css`, and the same test files
- **Polish (Phase 6)**: Depends on all stories

### Within Each Story

- Tests are written first and must fail before implementation
- Component before styles where they share a story; run tests last

### Parallel Opportunities

- T001, T002, T003 (different locale files)
- T006 ∥ T007, T011 ∥ T012, T015 ∥ T016 (component test file vs e2e file)
- T020 alongside T021 prep

## Parallel Example: Setup

```bash
Task: "Add langTip keys to src/locales/en.json"
Task: "Add langTip keys to src/locales/es.json"
Task: "Add langTip keys to src/locales/fr.json"
```

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1 → Phase 2 → Phase 3
2. **STOP and VALIDATE**: first-visit tooltip shows, dismisses, and disappears on language change
3. Demo if ready

### Incremental Delivery

1. Setup + Foundational → mount point ready
2. US1 → discoverable hint (MVP)
3. US2 → no repeat nagging
4. US3 → rotating multilingual message

## Notes

- [P] tasks = different files, no dependencies
- No new dependencies; reuse `safeStorage`, `getLocales()`, and existing `Layout`
- Leave `LanguageSwitcher` and `LocaleProvider` unchanged
- Commit after each task or logical group

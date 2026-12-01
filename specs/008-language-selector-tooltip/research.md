# Research: Language Selector Tooltip

No NEEDS CLARIFICATION items remained after spec; decisions below settle the open design choices.

## D1 — Where the tooltip renders
- **Decision**: A new `LanguageTooltip` component rendered by `Layout` inside a relatively positioned wrapper around `LanguageSwitcher`, shown only when `pathname === '/'`.
- **Rationale**: The selector lives in `Layout`'s header, and Layout already knows the route. The tooltip anchors to the selector with plain CSS absolute positioning (no positioning library).
- **Alternatives**: Render in `Home.tsx` (rejected: far from the selector in the DOM, hard to anchor); tooltip/popper library (rejected: Constitution V, new dependency).

## D2 — Rotating text without layout shift
- **Decision**: Render one message element per supported locale, stacked in a single CSS grid cell. Only the active one is visible (`visibility`), the rest are `aria-hidden`. The box therefore always sizes to the longest message.
- **Rationale**: Satisfies FR-006b and the "size must not jump" edge case without measuring text; adding a locale needs no code change since locales come from `getLocales()`.
- **Alternatives**: Swap a single text node (rejected: box resizes); fixed width/height (rejected: brittle for 320px and new locales).

## D3 — Rotation timer
- **Decision**: A `useEffect` with `setInterval(5000)` advancing an index over `getLocales()`, starting at the index of the active interface language; cleared on dismiss/unmount.
- **Rationale**: Simple, testable with Vitest fake timers. Interval is a named constant.
- **Alternatives**: CSS animation only (rejected: can't be asserted or paused cleanly, hurts a11y).

## D4 — Message translations
- **Decision**: Each locale file gets `langTip.message` (shown in that locale's own language) and `langTip.dismiss`. The component reads each locale's message directly from `dictionaries[code]` (the rotation needs other languages' strings, not the active translator's). The dismiss button uses the active interface language's label with a universal "×" glyph.
- **Rationale**: Constitution II (strings from resources; adding a language = add JSON). `locale-parity` test already enforces key parity.
- **Copy**: en "You can change the language here", es "Puedes cambiar el idioma aquí", fr "Vous pouvez changer la langue ici".

## D5 — Remembering dismissal
- **Decision**: `safeStorage` key `pe.langTip.dismissed = "1"`, written on dismiss or on interface-language change. Also treat an existing saved `pe.lang` as "already used the selector".
- **Rationale**: Reuses the existing storage wrapper; storage failure degrades to "reappears next visit" (spec edge case).
- **Alternatives**: sessionStorage (rejected: would reappear each session, violates FR-005).

## D6 — Detecting "used the selector"
- **Decision**: The tooltip compares the current `lang` to the one at mount; any change dismisses it. Language only changes through the selector.
- **Rationale**: No change to `LanguageSwitcher` or `LocaleProvider` APIs.

## D7 — Accessibility and motion
- **Decision**: Container `role="note"` with no live region (rotation never announced). Dismiss is a real `<button>` reachable by Tab (no focus trap, Escape also dismisses when focus is inside). Each message carries `lang`. Fade transition only inside `@media (prefers-reduced-motion: no-preference)`.
- **Rationale**: FR-006c, FR-008; avoids repeated screen-reader interruptions.

## D8 — Small screens
- **Decision**: Tooltip opens below the selector, right-aligned to it, `max-width: min(18rem, calc(100vw - 2rem))`, with a CSS caret pointing up. It sits over page content below the header, never over the selector.
- **Rationale**: SC-004 (320px) and FR-007.

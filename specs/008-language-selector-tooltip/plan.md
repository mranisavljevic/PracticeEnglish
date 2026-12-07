# Implementation Plan: Language Selector Tooltip

**Branch**: `008-language-selector-tooltip` | **Date**: 2026-12-01 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/008-language-selector-tooltip/spec.md`

## Summary

Show a small, dismissible callout under the header language selector on the home page only. Its message rotates through all supported languages every 5 seconds (starting with the active one) inside a fixed-size box. Dismissal, or any language change, is remembered in `localStorage` so it never returns. Implemented as one new React component, CSS, two new translation keys per locale, and tests. No new dependencies.

## Technical Context

**Language/Version**: TypeScript 6 (strict), React 19

**Primary Dependencies**: react-router-dom 7 (existing); no new dependencies

**Storage**: `localStorage` via existing `safeStorage` (key `pe.langTip.dismissed`)

**Testing**: Vitest + Testing Library (unit/component, fake timers), Playwright (e2e, mobile viewport)

**Target Platform**: Mobile-first web (Vite), desktop enhanced

**Project Type**: Single-page web app

**Performance Goals**: No extra network requests; negligible render cost (one 5 s interval)

**Constraints**: No layout shift while rotating; usable at 320px; keyboard operable; reduced-motion respected; no analytics changes

**Scale/Scope**: One component, ~3 locale files, 1 CSS block

## Constitution Check

| Principle / Rule | Status | Notes |
|------------------|--------|-------|
| I. Mobile-First | PASS | Designed for 320px first; tooltip never blocks controls |
| II. Multilingual | PASS | Strings in locale JSON; rotation iterates `getLocales()`, so new locales need no code change |
| III. Resume | PASS | Not affected |
| IV. Test-First | PASS | Component tests (visibility, rotation, dismiss, language change, route scope, storage failure) and an e2e spec written first and seen failing |
| V. Simplicity | PASS | No dependencies; plain CSS positioning; reuses `safeStorage` |
| Accessibility constraint | PASS | Real button, no focus trap, no live region, `lang` per message |
| No personal data / analytics | PASS | Stores a boolean flag only; no new events |
| New text translated | PASS | en/es/fr added together |

Re-check after design: still PASS, no violations; Complexity Tracking not needed.

## Project Structure

### Documentation (this feature)

```text
specs/008-language-selector-tooltip/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/ui-contract.md
└── tasks.md        # created by /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── LanguageTooltip.tsx      # new: rotating, dismissible callout
│   └── Layout.tsx               # render tooltip in header on "/" only
├── locales/{en,es,fr}.json      # add langTip.message, langTip.dismiss
└── styles/base.css              # .lang-tip styles, caret, reduced-motion fade

tests/
├── component/language-tooltip.test.tsx   # new
└── e2e/language.spec.ts                  # extend
```

**Structure Decision**: Existing single-project layout. The tooltip lives in `Layout` next to `LanguageSwitcher`; `LanguageSwitcher` and `LocaleProvider` are unchanged.

## Complexity Tracking

No constitution violations.

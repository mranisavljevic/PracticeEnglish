# Quickstart: Validating the Language Selector Tooltip

## Prerequisites
`npm install`, then a fresh browser profile (or clear `localStorage`).

## Automated
- `npm run check` — typecheck, lint, unit/component tests, catalog validation.
- `npm run test:e2e` — Playwright (mobile viewport), includes the tooltip spec.

## Manual scenarios
1. **Discovery (US1)**: `npm run dev`, open `/` with empty storage → tooltip appears under the language selector with the message in the page language.
2. **Rotation (US3)**: wait 5 s per step → message cycles en → es → fr → en…; box size and position never change.
3. **Dismiss**: click ×, or Tab to it and press Enter → disappears. Reload → stays hidden (US2).
4. **Selector**: clear storage, pick another language → tooltip disappears, UI switches, reload → no tooltip.
5. **Scope**: with storage cleared, open a book/unit/track URL → no tooltip.
6. **Small screen**: 320px viewport, each language → text fully visible, selector uncovered.
7. **Reduced motion**: enable "reduce motion" in the OS → message changes with no fade.
8. **Storage blocked**: disable site storage → tooltip shows, is dismissible, no errors.

Details: see [contracts/ui-contract.md](contracts/ui-contract.md) and [data-model.md](data-model.md).

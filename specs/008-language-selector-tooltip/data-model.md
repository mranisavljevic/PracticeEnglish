# Data Model: Language Selector Tooltip

## Tooltip dismissal state (persisted)
| Field | Type | Storage |
|-------|------|---------|
| `pe.langTip.dismissed` | `"1"` or absent | `localStorage` via `safeStorage` |

- Absent → tooltip eligible. `"1"` → never shown again on this browser.
- Transitions: absent → `"1"` on (a) dismiss click/key, (b) interface language change. No reverse transition.
- Also treated as dismissed when `pe.lang` is already saved (visitor used the selector before this feature shipped).
- No personal data.

## Tooltip view state (in-memory only)
| Field | Type | Notes |
|-------|------|-------|
| `visible` | boolean | initial = on home route and not dismissed |
| `activeIndex` | number | index into `getLocales()`; starts at the active interface language; advances every 5 s modulo locale count |
| `initialLang` | string | language at mount; a different `lang` later means the selector was used |

## Translation keys (added to every `src/locales/*.json`)
- `langTip.message` — the hint, in that locale's own language
- `langTip.dismiss` — accessible label for the close button

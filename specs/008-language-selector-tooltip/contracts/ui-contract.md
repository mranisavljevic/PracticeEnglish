# UI Contract: Language Selector Tooltip

## Visibility
- Rendered only on route `/`. Never on book, unit, track, or not-found routes.
- Hidden when `localStorage['pe.langTip.dismissed'] === '1'` or a language was previously saved.

## DOM
```
<div class="lang-tip" role="note" data-testid="lang-tip">
  <p lang="en" class="lang-tip__msg is-active">…</p>
  <p lang="es" class="lang-tip__msg" aria-hidden="true">…</p>
  <p lang="fr" class="lang-tip__msg" aria-hidden="true">…</p>
  <button type="button" class="lang-tip__close" aria-label="{langTip.dismiss}">×</button>
</div>
```
- One `<p>` per supported locale, in `getLocales()` order; exactly one is active.
- Element is positioned below the language selector; it must not overlap `.lang-switcher`.

## Behaviour
| Trigger | Result |
|---------|--------|
| Page load (eligible) | Tooltip visible, active message = interface language |
| Every 5 000 ms | Next locale becomes active, wraps to first |
| Click / tap / Enter / Space on close button | Hidden, flag stored |
| Escape while focus is inside tooltip | Same as close |
| Interface language changes | Hidden, flag stored |
| Navigation away from `/` | Unmounted (flag not stored) |

## Non-goals
Tooltip never moves focus, never traps focus, never uses `aria-live`, and never changes the interface language.

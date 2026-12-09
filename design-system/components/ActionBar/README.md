# ActionBar
A bar that floats at the bottom centre of the view while something is pending: **unsaved changes** (count, invalid count, a note about when the change takes effect, Discard/Save) or a **selection** (count, bulk actions, clear). `.uw-actionbar`: `surface`, `radius-lg`, `shadow-popover`.

- Appears with a 160ms rise when there's something to act on; leaves when there isn't. The page reserves its height at the bottom so it never covers the last row.
- Say what saving actually does. If a change only applies after a restart, the bar says so rather than implying it took effect.
- Save with invalid fields: keep the button and, on click, scroll to the first invalid field.
- Leaving the page with unsaved changes asks first.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `label` | `string` | — | Accessible region name |
| `count` | `number` | — |  |
| `invalidCount` | `number` | 0 | Dirty bar |
| `note` | `string` | — | e.g. restart notice |
| `saving` | `boolean` | false |  |
| `children` | `Snippet` | — | Actions |
| `height` | `number` |  | Bindable; measured |

**Existing behaviour to reuse (not its look):** gsm-mc-beta-ui `FloatingBar.svelte`, `config/DirtyBar.svelte`, `library/SelectionBar.svelte`.

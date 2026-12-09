# Sheet
A panel that slides over the page from an edge: mobile navigation, filters, an item's details. `.uw-sheet` (380px from the right by default; full width below 480px) on a `scrim`, with `__header`, scrolling `__body`, optional `__footer`.

- Behaves like `Dialog` (focus trap, Escape, scrim click) but keeps the page's context visible.
- Left sheets are for navigation (the docs' mobile nav), right sheets for details and filters, bottom sheets for `Popover`s on phones.
- Slide 240ms ease-out; fade only with `prefers-reduced-motion`.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `open` | `boolean` | false | Bindable |
| `side` | `'left' \| 'right' \| 'bottom'` | 'right' |  |
| `title` | `Content` | — |  |
| `children / footer` | `Snippet` | — |  |

**Existing behaviour to reuse (not its look):** upwell-docs `MobileNav.svelte`.

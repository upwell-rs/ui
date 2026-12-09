# PageNav
Previous and next page in reading order, at the end of a guide. `.uw-pagenav`: two cards, previous left and next right (next stays right even when there's no previous).

- Order comes from the sidebar, never declared per page.
- `[` and `]` keyboard shortcuts go to the same pages.
- Symbol and reference pages have no reading order: show a "Back to the guides" link instead.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `previous / next` | `{ title, href }` | — |  |

**Existing behaviour to reuse (not its look):** upwell-docs `PageNav.svelte`, `ReferenceNote.svelte`.

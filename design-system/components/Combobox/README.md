# Combobox
A text input that filters a list as you type and picks one (or several) values. Input with `role="combobox"` and `aria-expanded`, a `.uw-menu` listbox below with `role="option"` items; the keyboard-highlighted item has `data-highlighted`, the chosen one `aria-selected="true"` and a tick.

- Matches are marked with `<mark>` (accent tint, semibold), using the matcher's ranges, not a second search.
- No results: `.uw-combobox__empty` says so and, where possible, offers to create the value.
- Multi-select: chosen values become removable `Tag`s inside the field.
- Use over `Select` when there are more than ~15 options or values are typed more than picked.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `T[]` | — |  |
| `value` | `T \| T[]` | — | Bindable |
| `filter` | `(item, query) => ranges \| null` | fuzzy |  |
| `itemLabel` | `(item) => string` | — |  |
| `multiple` | `boolean` | false |  |
| `creatable` | `boolean` | false |  |
| `item` | `Snippet<[T, ranges]>` | — | Custom row |

**Existing behaviour to reuse (not its look):** upwell-docs `search/SearchInput.svelte`, `SearchResults.svelte` and `Highlight.svelte` (listbox, active option, match ranges).

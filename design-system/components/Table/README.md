# Table
Rows of records with several comparable columns: crates, releases, jobs, members. `.uw-table` inside `.uw-table-wrap` (bordered, `radius-lg`, scrolls horizontally); sticky header on `surface-raised`, 44px rows with hairlines, hover on `surface-raised`, selected rows `aria-selected="true"` on `accent-surface`.

- Numbers right-aligned with tabular figures (`.num`); secondary columns `.muted`.
- Sortable headers are buttons with `aria-sort` on the `th`. One sort at a time.
- Selection: a checkbox column; the header checkbox goes indeterminate. Bulk actions appear in `.uw-table-bar`.
- Long tables virtualise rows; the footer bar shows the range ("1–40 of 2,310").
- Under ~4 columns or on phones, consider a `DataView` list instead.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `rows` | `T[]` | — |  |
| `columns` | `{ key, header, cell?, sortable?, align? }[]` | — |  |
| `sort` | `{ key, dir }` | — | Bindable |
| `selected` | `Set<Key>` | — | Bindable; enables the checkbox column |
| `getKey` | `(row) => Key` | — |  |
| `virtual` | `boolean` | false |  |

**Existing behaviour to reuse (not its look):** docs-kit `SymbolsIndex.svelte` (virtualised index) and homeledger kit `VirtualList`.

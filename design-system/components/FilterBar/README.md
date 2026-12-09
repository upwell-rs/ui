# FilterBar
The controls above a list or table: search, facet chips, a result count, and the layout toggle. Facets (`.uw-facet`) are dashed pills that open a `Menu` of values; with a value chosen they turn solid on `accent-surface` and read "Loader: **Fabric**".

- Filter state lives in the URL query, so filtered views can be shared and survive reload.
- The count always shows matches out of total ("8 of 214"). With no matches, the list shows an empty state with "Clear filters".
- Search filters as you type (debounced ~150ms) and never needs Enter.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `query` | `string` | '' | Bindable |
| `facets` | `{ id, label, value, options, anyLabel? }[]` | [] |  |
| `count / total` | `number` | — |  |
| `layout` | `'grid' \| 'list'` | — | Bindable; omit to hide the toggle |

**Existing behaviour to reuse (not its look):** gsm-ui `ListFilter.svelte`; gsm-mc-beta-ui `library/FacetChip.svelte`; upwell-docs `TopicFilter.svelte`.

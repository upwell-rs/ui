# Tag
A small, often removable value: selected features, applied filters, topics. `.uw-tag` (24px, `radius-sm`, `surface-raised`, hairline) with an optional remove button; `--mono` for crate features and identifiers.

- Tag vs Badge: a Badge labels status and is never interactive; a Tag is a value the reader added or can remove.
- Toggle filters are **chips** (`.uw-chip`, pill, `aria-pressed`), as in the feed and topic filter.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `label` | `Content` | — |  |
| `onremove` | `() => void` | — | Shows the remove button |
| `mono` | `boolean` | false |  |

**Existing behaviour to reuse (not its look):** upwell-docs `TopicFilter.svelte` for chips.

# Timeline
A vertical history of events: a release history, an item's change log, a bill's occurrences. `.uw-timeline` rows with a dot on a connecting line, title, meta line and a right-aligned date; the latest or current entry `data-state="active"` (filled `accent` dot).

- Newest first. Group by month when there are many.
- Dates use the same format as `FeedItem`; tabular figures.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `{ title, meta?, date, active? }[]` | — |  |
| `item` | `Snippet` | — | Custom row |

**Existing behaviour to reuse (not its look):** homeledger-web `OccurrenceHistoryList.svelte`, `BillHistoryEditor.svelte`.

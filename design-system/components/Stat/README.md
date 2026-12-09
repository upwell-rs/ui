# Stat
Headline numbers. **StatCard** (`.uw-stat`) is a card with a muted label, a large value (28px, tabular figures) and an optional caption. **MetricTile** (`.uw-metric`) is a small inset tile on `surface-sunken` for one figure in a `.uw-metrics` grid (Average, p95, Lowest, Highest).

- Value first in importance: label above it in `text-muted`, caption below in `text-subtle`.
- `accent` on the value (`__value--accent`) marks the one figure the view is about. At most one per row.
- Format numbers for the reader's locale, with units ("1.8 ms", "48,210"). Never show raw floats.
- Captions give context ("+12% from November"). Don't colour them red or green; if a change matters, say so in words.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `label` | `Content` | — |  |
| `value` | `Content` | — |  |
| `caption` | `Content` | — | StatCard only |
| `accent` | `boolean` | false | StatCard only |

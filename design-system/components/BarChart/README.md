# BarChart
A compact column chart for a short numeric history (downloads per month, build times). History bars in `border-strong`, the latest recorded bar in `accent`, forecast bars outlined and dashed. An optional dashed average line is in `text-subtle`, labelled on the right.

- One series. For comparisons, several series or long axes, use a real charting library with these tokens.
- Bars are at most 32px wide, `radius-sm` on top. Labels under the bars use `small` in `text-subtle`; values go in a tooltip on hover/focus, not above every bar.
- Stacked segments (e.g. weeks in a month): recorded parts filled, projected parts outlined, same colours.
- Always include a legend when forecast bars appear, and an accessible table or summary sentence for screen readers.
- Long histories: lay bars out at a fixed width in a horizontal `VirtualList`, scrolled to the newest.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `data` | `BarDatum[]` | — | `{ label, value?, predicted?, segments? }` |
| `format` | `(n: number) => string` | String | Tooltip and average label |
| `average` | `number` | — | Draws the average line |
| `highlightLast` | `boolean` | true | `accent` on the latest recorded bar |
| `height` | `number` | 140 | Plot height in px |
| `scrollable` | `boolean` | false | Virtualised horizontal scroll |
| `barWidth` | `number` | 28 | Column width when scrollable |

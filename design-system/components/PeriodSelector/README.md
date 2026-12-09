# PeriodSelector
Steps through a sequence of periods (months, weeks, releases) with previous/next buttons around the current label. Same `.uw-stepper` frame as `NumberInput`, with an `<output>` in the middle.

- The label is the full period ("December 2026"); a ghost "Today" button returns to the current one when you've stepped away.
- Clicking the label may open a `Popover` with a month grid for big jumps.
- Disable stepping past available data by hiding that button's effect and explaining in a tooltip, not by greying it out.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `value` | `Period` | — | Bindable |
| `step` | `'month' \| 'week' \| 'year'` | 'month' |  |
| `min / max` | `Period` | — |  |
| `format` | `(p) => string` | locale month |  |

**Existing behaviour to reuse (not its look):** homeledger-web `PeriodSelector.svelte`.

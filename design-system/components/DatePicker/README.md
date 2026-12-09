# DatePicker
A date or date range: a `TextField` that accepts typed dates, with a calendar icon that opens a `Popover` month grid (`.uw-calendar`). Today has a ring (`data-today`), the selection is an `accent` fill (`aria-selected="true"`), days in a range sit on `accent-surface` (`data-in-range`), days from other months are `text-subtle`.

- Typing is always allowed and parsed leniently in the reader's locale ("14 dec", "2026-12-14"). The grid is a helper, not the only way in.
- Weeks start on the locale's first day (Monday in Sweden). Show the format in the help text if typing fails.
- Keys: arrows move by day/week, Page Up/Down by month, Enter selects, Escape closes.
- For "this month / last month" style navigation, `PeriodSelector` is simpler.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `value` | `Date \| { start, end }` | — | Bindable |
| `mode` | `'single' \| 'range'` | 'single' |  |
| `min / max` | `Date` | — |  |
| `disabled` | `(d) => boolean` | — | Unavailable days |
| `locale` | `string` | document |  |

**Existing behaviour to reuse (not its look):** @tosic/uikit `DatePicker`.

# Meter
A measured amount within a known range where the level itself means something: memory, disk, quota. Like `ProgressBar` but `role="meter"` and coloured by level: `data-level="ok"` (success), `high` (warning), `critical` (danger), with thresholds set by the caller.

- Meter is a measurement (can go up or down); ProgressBar is a task moving to completion.
- The value line states the level in words when it isn't ok ("41 of 50 GB · high").

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `value` | `number` | — |  |
| `min / max` | `number` | 0 / 100 |  |
| `high / critical` | `number` | — | Thresholds |
| `label` | `Content` | — |  |
| `valueLabel` | `Content` | — |  |

**Existing behaviour to reuse (not its look):** @tosic/uikit `Meter`.

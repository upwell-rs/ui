# ToggleGroup
Buttons that stay pressed: formatting, view options, filters in a toolbar. `.uw-toggle` (`aria-pressed`) alone or in a `.uw-toggle-group` (multiple can be on). Pressed: `accent-surface` with `accent` icon/text.

- Toggle vs `Switch`: a toggle changes how something is shown or edited right here; a switch changes a setting.
- Toggle group vs `SegmentedControl`: a toggle group allows any combination; a segmented control is exactly one.
- Icon-only toggles need `aria-label` and a `Tooltip`.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `pressed` | `boolean` | false | Bindable (Toggle) |
| `value` | `string[]` | [] | Bindable (ToggleGroup) |
| `items` | `{ value, label, icon? }[]` | — | ToggleGroup |
| `size` | `'sm' \| 'md'` | 'sm' |  |

**Existing behaviour to reuse (not its look):** @tosic/uikit `Toggle`, `ToggleGroup`.

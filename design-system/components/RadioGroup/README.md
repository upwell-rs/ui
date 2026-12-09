# RadioGroup
Pick exactly one of 2–5 options, all visible. `.uw-fieldset` with `role="radiogroup"` and a `<legend>`, holding `.uw-check.uw-check--radio` items (`data-state="checked"` on the chosen one).

- Use when the reader should compare options side by side. 2–4 short options in a toolbar: `SegmentedControl`. Options that need a paragraph: `OptionCard`. More than 5: `Select`.
- Always preselect a sensible default unless choosing is the point.
- Arrow keys move between options; Tab enters and leaves the group.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `options` | `{ value, label, description? }[]` | — |  |
| `value` | `V` | — | Bindable |
| `legend` | `Content` | — |  |
| `orientation` | `'vertical' \| 'horizontal'` | 'vertical' |  |

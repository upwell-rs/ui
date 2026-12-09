# Checkbox
An on/off choice that takes effect when a form is submitted. `.uw-check` with `data-state="checked|unchecked|indeterminate"`, wrapping a visually hidden `<input type="checkbox">`, a `__box` and the label text (optional `<small>` help line).

- 18px box, `radius-sm`, `border-strong` border; checked and indeterminate fill with `accent` and an `on-accent` tick or dash.
- The whole label is the click target. Disabled: `aria-disabled="true"`, label in `text-subtle`, and the help line says why.
- Use `Switch` for settings that apply immediately; Checkbox for choices in a form with a submit button.
- Groups: wrap in `.uw-fieldset` with a `<legend>`. A parent "all" checkbox goes indeterminate when some children are checked.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `checked` | `boolean \| 'indeterminate'` | false | Bindable |
| `label` | `Content` | — |  |
| `description` | `Content` | — | Help line |
| `disabled` | `boolean` | false |  |
| `name / value` | `string` | — | Form submission |

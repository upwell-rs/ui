# TextField
Single-line text entry with a label, optional help or error text, and optional prefix/suffix affixes. Markup: `.uw-field` wrapping `__label`, the input and `__help` / `__error`; affixes via `.uw-input-group`.

- Always pair with a visible label, or an `aria-label` for search.
- Placeholders show a real example (`https://upwell.rs/feed.xml`); never repeat the label.
- Affixes (`.uw-input-group__affix`) hold short units or symbols: "seconds", "https://", "/mo". Not icons and not buttons.
- Search: `.uw-search` with a 16px search icon first; show the `/` shortcut with `.uw-kbd`.
- Errors: `aria-invalid="true"` plus `__error` text that says what to do.
- Border is `border-strong` (3:1 on every surface); focus swaps it for a 2px `accent` outline.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `label` | `Content` | — | Visible label, wired to the input |
| `value` | `string \| number` | '' | Bindable |
| `prefix` | `Content` | — | Leading affix |
| `suffix` | `Content` | — | Trailing affix |
| `help` | `Content` | — | Helper text under the field |
| `error` | `string` | — | Error text; sets `aria-invalid` |
| `...rest` | `HTMLInputAttributes` |  |  |

# OptionCard
A large selectable option with a title and a one-line description: a richer radio button for choices that need explaining (onboarding, a template picker). `.uw-option` with `role="radio"` and `aria-checked`, inside a `role="radiogroup"`.

- Selected: `accent` 2px border, `accent-surface` fill, a filled radio mark. The mark is there so selection doesn't depend on colour alone.
- Stack vertically, 2–4 per group. More options: use `Select`.
- Title 2–5 words, description one sentence about what you get.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `title` | `Content` | — |  |
| `description` | `Content` | — |  |
| `selected` | `boolean` | false |  |
| `onselect` | `() => void` | — |  |

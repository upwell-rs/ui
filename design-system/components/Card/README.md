# Card
A bounded block for one thing (a project, a doc link, a release); `.uw-card`, plus `--link` when the whole card is an `<a>`.

- Structure: `__head` (title + optional badge), `__body` (one or two sentences), `__meta` (version, date).
- `surface-raised`, 1px `border`, `radius-lg`, `space-4` padding. Hover on link cards: `border-strong` + `shadow-sm`, no lift animation.
- Cards in a grid share one height; don't nest cards or put more than one button in a card.
- Lists of many items (feeds, search results) use rows (`FeedItem`), not cards.
- Padding: `sm` (`space-3`), `md` (`space-4`, default), `lg` (`space-6`). `stack` lays children out vertically with a `space-3` gap.
- A card with an `onclick` renders as a `<button>`; with `href` as an `<a>`. Never put another button inside a clickable card.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `padding` | `'sm' \| 'md' \| 'lg'` | `'md'` | |
| `stack` | `boolean` | `false` | Vertical stack with `space-3` gap |
| `href` / `onclick` | `string` / handler | — | Makes the whole card interactive |
| `children` | `Snippet` | — | |

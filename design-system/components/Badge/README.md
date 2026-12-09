# Badge
A small pill that labels status, version or category; `.uw-badge` on a `<span>`.

- `--success` stable / passing, `--warning` pre-1.0, deprecated, breaking, `--danger` security advisory, `--accent` releases, plain for neutral categories (Blog, Docs), `--mono` for version numbers and crate names.
- `--signal` (Rust orange, solid) is the only loud badge: "New" on at most one item per view.
- Add `<span class="uw-dot"></span>` before the text for live status. Status must always be readable from the word, not only the colour.
- 1–2 words. Sentence case ("Pre-1.0", "Security"); don't uppercase.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `variant` | `'neutral' \| 'accent' \| 'success' \| 'warning' \| 'danger' \| 'signal'` | `'neutral'` | |
| `mono` | `boolean` | `false` | Versions and crate names |
| `dot` | `boolean` | `false` | Leading status dot |
| `children` | `Snippet` | — | 1–2 words |

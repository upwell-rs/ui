# Avatar
A circle with a person's initial on one of five colour slots (`avatar-1` … `avatar-5`). `.uw-avatar.uw-avatar--<slot>`, sizes `--sm` 24, default 32, `--lg` 40.

- Pick the slot from a hash of the name, so a person keeps their colour everywhere. Pass `color` only to override.
- One initial, uppercase. Show the full name next to it or as `aria-label`; the colour means nothing on its own.
- Overlapping groups: `.uw-avatar-stack` (each ringed in `surface`), max 3 then a `+N` badge.
- Presence: wrap in `.uw-avatar-wrap` and add `.uw-presence` with `data-state="online|idle|busy|offline"` (success, warning, danger, grey dot ringed in `surface`). Always say the state in the tooltip or member list too.
- Slots are the same in every palette, so a person's colour doesn't change when the reader switches theme.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `name` | `string` | — | Full name; first character shown |
| `size` | `'sm' \| 'md' \| 'lg'` | 'md' |  |
| `presence` | `'online' \| 'idle' \| 'busy' \| 'offline'` | — | Presence dot |
| `color` | `1 \| 2 \| 3 \| 4 \| 5` | hash(name) | Override the slot |

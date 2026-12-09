# Rail
A narrow vertical strip of large icon buttons for switching between top-level spaces: chat servers, workspaces, apps. `.uw-rail` (64px, `surface-sunken`) of 44px `__item`s (image, initials or icon). Current space: `aria-current="page"` (accent fill and a bar on the left edge); unread: a short bar; counts: a signal-orange `__badge`.

- Every item has an `aria-label` and a `Tooltip` with the full name.
- Fixed items (home, DMs) first, a separator, then the user's spaces, then "Add".
- Reorderable by drag; keyboard ↑/↓ move, Enter opens.
- Sits left of the `AppShell` sidebar; on phones it lives in the left `Sheet`.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `{ id, label, icon?, image?, unread?, count? }[]` | — |  |
| `current` | `string` | — |  |
| `onselect` | `(id) => void` | — |  |

**Existing behaviour to reuse (not its look):** voxa-web `ServerIcon.svelte`; voxa desktop-app `views/chat/tab_rail.rs`, `components/server_icon.rs`.

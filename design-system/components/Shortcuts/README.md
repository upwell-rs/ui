# Shortcuts
Keyboard keys (`.uw-kbd`) and the panel listing every shortcut, opened with `?`. `.uw-shortcuts` rows: action on the left, keys on the right.

- Show the platform's modifier (⌘ on macOS, Ctrl elsewhere). Sequences ("g h") are separate keys; chords ("⌘ K") too.
- Shortcuts never fire while typing in a field. Every shortcut has a clickable equivalent.
- Mention shortcuts in tooltips and menus so they're discoverable.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `shortcuts` | `{ keys: string[], label, run }[]` | — |  |

**Existing behaviour to reuse (not its look):** upwell-docs `Shortcuts.svelte` (TanStack Hotkeys).

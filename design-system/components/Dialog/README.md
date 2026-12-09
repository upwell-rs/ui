# Dialog
A modal overlay that asks for a decision or holds a short focused task. Uses the native `<dialog>` (`showModal()`), styled `.uw-dialog` with `__header` (title + close `IconButton`), `__body` and an optional `__footer` on `surface-raised`. The backdrop is `scrim`.

- Sizes: `--sm` 440, default 520, `--lg` 640. Max height is the viewport minus 48px; only the body scrolls.
- Closes on Escape, the close button and a backdrop click, except when closing would lose typed input.
- Footer: actions right-aligned, the confirming action last. Destructive confirms use `--danger` and name the action ("Revoke token", not "OK").
- Title is a question or a task ("Revoke this token?", "Add a feed"). Body is 1–3 sentences.
- Motion: fade the scrim and rise the sheet 8px over 160ms; none with `prefers-reduced-motion`.
- Don't stack dialogs. Long forms get their own page.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `open` | `boolean` | false | Bindable |
| `title` | `Content` | — |  |
| `size` | `'sm' \| 'md' \| 'lg'` | 'md' |  |
| `children` | `Snippet` | — | Body |
| `footer` | `Snippet` | — | Action bar |
| `onclose` | `() => void` | — | After any close request |

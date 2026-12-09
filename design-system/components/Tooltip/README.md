# Tooltip
A short label that appears on hover and keyboard focus, usually naming an icon-only control. `.uw-tooltip` with `role="tooltip"`, inverted colours (`text` background, `surface` text), 12px medium.

- Text only, one line, no links or buttons. Anything interactive or longer is a `Popover` or `HoverCard`.
- Can show the keyboard shortcut after the label.
- 400ms delay before showing, instant between neighbouring tooltips, hides on Escape. Never the only place important information lives (touch has no hover).

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `content` | `Content` | — |  |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | 'top' |  |
| `delay` | `number` | 400 | ms |
| `children` | `Snippet` | — | The trigger |

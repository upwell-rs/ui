# Menu
A list of actions that opens from a button (DropdownMenu) or right-click (ContextMenu). `.uw-menu` with `role="menu"`, `__item` rows (32px, 16px icon, label, optional `uw-kbd` or `__hint` on the right), `__label` group headings and `__sep` dividers.

- The keyboard-highlighted item gets `data-highlighted`; checkable items use `role="menuitemcheckbox"` + `aria-checked` with a tick.
- Destructive items (`--danger`) go last, after a separator, and confirm with a `Dialog` if they can't be undone.
- Up to ~10 items. Submenus only one level deep.
- Type-ahead jumps to items by first letter; Escape closes and returns focus.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `MenuItem[]` | — | `{ label, icon?, shortcut?, onselect, danger?, checked? }` or groups |
| `trigger` | `Snippet` | — | Button; omit for a context menu |
| `open` | `boolean` | false | Bindable |

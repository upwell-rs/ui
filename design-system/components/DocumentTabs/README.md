# DocumentTabs
Tabs for things the person opened, like an editor: config files, consoles, chats. `.uw-doctabs` strip on `surface-raised`; each `.uw-doctab` has an icon, name and close button; the active tab joins the content below (`surface`, accent top edge). Unsaved tabs (`data-state="dirty"`) show a dot in place of the close button until hovered.

- Drag to reorder (`data-state="dragging"`); middle-click or ⌘W closes; closing a dirty tab asks to save.
- Overflowing tabs scroll horizontally, with the active one always scrolled into view.
- Content views that don't come and go use `Tabs`.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `tabs` | `{ id, label, icon?, dirty? }[]` | — | Bindable order |
| `active` | `string` | — | Bindable |
| `onclose` | `(id) => void` | — |  |
| `onadd` | `() => void` | — |  |

**Existing behaviour to reuse (not its look):** @tosic/uikit `Tabs` (TabsAction, TabsTabReorderControl, closable tabs).

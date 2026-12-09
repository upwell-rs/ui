# Button
Triggers an action or navigates to a primary destination; `.uw-button` on a `<button>` or `<a>`.

**Markup:** `<button class="uw-button uw-button--primary">Get started</button>`. Add an icon as a 16px inline SVG child, after the label for "go somewhere" (arrow, external) and before it for an action (download, copy).

| Modifier | Use |
|---|---|
| (none) | Secondary. The default; most buttons are this. |
| `--primary` | The one main action of a view: "Get started", "Download". **At most one per view.** |
| `--ghost` | Low-emphasis actions in toolbars, headers and card footers. |
| `--danger` | Destructive, irreversible actions only. Outlined, never solid. |
| `--sm` / `--lg` | 28px for dense toolbars and tables; 44px for the hero CTA only. |
| `--icon` | Square icon-only button. Must have `aria-label`. |

- Labels: sentence case, verb first, 1–3 words. "Read the guide", not "Click here" or "Submit".
- Don't disable a button to say "not yet"; keep it enabled and explain on click.
- Focus shows a 2px `accent` ring offset by 2px; never remove it.
- `--block` stretches to the container width (forms in a narrow column, mobile sheets).

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'secondary'` | Secondary is the default, not primary |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | |
| `block` | `boolean` | `false` | Full width |
| `href` | `string` | — | Renders an `<a>` with identical styling |
| `children` | `Snippet` | — | Label, optionally with a 16px icon |
| `...rest` | `HTMLButtonAttributes` / `HTMLAnchorAttributes` | | |

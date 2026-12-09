# ConfirmDialog
A small `Dialog` (`role="alertdialog"`) that asks before an action: heading as a question naming the thing, one or two sentences on the consequence, Cancel and a confirm button named after the action. Opened imperatively (`await confirm({...})`) from a single host mounted in the layout.

- `destructive` makes the confirm button `--danger` and puts initial focus on Cancel.
- For actions that destroy a lot (a server, a workspace), require typing the name; the confirm button explains what's missing until it matches instead of being disabled.
- Never confirm reversible actions; offer Undo in a `Toast` instead.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `heading` | `string` | — | A question naming the thing |
| `message` | `string` | — | The consequence |
| `confirmLabel` | `string` | 'Confirm' | Name the action |
| `destructive` | `boolean` | false |  |
| `requireText` | `string` | — | Type-to-confirm |
| `returns` | `Promise<boolean>` |  | From `confirm()` |

**Existing behaviour to reuse (not its look):** gsm-mc-beta-ui `ConfirmDialog.svelte` + `ConfirmHost.svelte`.

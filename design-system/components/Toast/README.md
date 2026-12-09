# Toast
A brief, non-blocking message that confirms what the reader just did or reports that it failed. `.uw-toast` (360px, `surface`, `shadow-popover`), stacked bottom-right in a `.uw-toaster`; one icon, a sentence, optional action.

- Only for responses to the reader's own action ("Copied", "Settings saved", "Couldn't save"). Never for news, marketing or anything they must act on later: that's a `Banner`.
- Success disappears after 4s (paused on hover/focus); errors stay until dismissed and offer Retry.
- Progress toast: for a task the reader just started that takes a few seconds (export, upload). Spinner, name, a `ProgressBar`, Cancel; it turns into the success or error toast when done. Longer jobs belong in `TaskList`.
- Success uses `role="status"`, errors `role="alert"`. At most 3 visible; older ones collapse.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `toast.success / toast.error` | `(message, opts?) => id` | — | Imperative API |
| `opts.description` | `string` | — |  |
| `opts.action` | `{ label, onclick }` | — |  |
| `opts.duration` | `number` | 4000 | ms; errors default to persistent |

**Existing behaviour to reuse (not its look):** upwell-docs `Notifications.svelte` and `CopyButton.svelte`; @tosic/uikit `Toaster`, `ProgressToast`, `LayeredToaster`.

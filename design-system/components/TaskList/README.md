# TaskList
Background jobs and what happened to them: installs, exports, backups, deploys. `.uw-tasks` rows (`.uw-task`, `data-state="running|success|error|cancelled"`): status icon (spinner while running), title, a detail line, an optional `ProgressBar`, and on the right a count or time plus Cancel/Retry.

- Running first, then most recent. Finished tasks stay for the session so people can see what ran.
- Errors say what failed and why in one line, with Retry. Never just "Failed".
- A count of running tasks can live in the `StatusBar`, opening this list in a `Popover` or `Sheet`.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `tasks` | `TaskRecord[]` | — | `{ id, title, detail?, state, progress?, startedAt, finishedAt? }` |
| `oncancel / onretry` | `(id) => void` | — |  |

**Existing behaviour to reuse (not its look):** gsm-mc-beta-ui `activity/TaskRow.svelte`.

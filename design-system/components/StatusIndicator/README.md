# StatusIndicator
The live state of something that runs: a server, a service, a deploy, a connection. `.uw-status` pill with a dot and a word; `data-state` = `running` (success dot), `starting`/`stopping` (info dot with a slow pulse), `stopped` (grey), `degraded` (warning), `failed` (danger pill), `deleted` (dashed, muted).

- The word always carries the state; colour and pulse only reinforce it.
- Use in list rows, `PageHeader`s and the `StatusBar`. For a long-lived problem with details, pair with a `Banner` on that page (the "lifecycle banner").
- Update live; don't animate the change beyond the colour transition.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `state` | `'running' \| 'starting' \| 'stopping' \| 'stopped' \| 'degraded' \| 'failed' \| 'deleted'` | — |  |
| `label` | `string` | from state | Override the word |

**Existing behaviour to reuse (not its look):** gsm-ui `ServerStatusChip.svelte`, `ServerLifecycleChip.svelte`, `ServerLifecycleBanner.svelte`.

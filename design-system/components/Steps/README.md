# Steps
An ordered procedure inside a guide. `.uw-steps-doc`: each step has a numbered 28px circle on a connecting line, an `h3` title and its content (prose, code, callouts).

- Authors write ordinary `###` headings inside `<Steps>`; each becomes a step. Steps keep their heading ids, so they can be deep-linked.
- 3–8 steps. A step is one action; if it has sub-steps, split it.
- Not for app flows; that's `StepFlow`.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `children` | `Snippet` | — | Content with h3 headings |

**Existing behaviour to reuse (not its look):** upwell-docs `Steps.svelte`.

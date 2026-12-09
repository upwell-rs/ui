# PageHeader
The top of an app page: optional `Breadcrumbs`, the title (h1, 24px) with an optional `StatusIndicator`, one subtitle line of key facts, actions on the right, and optional `Tabs` that sit on the header's bottom rule.

- At most one primary action; others secondary; the rest in a `Menu` behind a more button.
- Subtitle is facts separated by " · ", not a sentence of marketing.
- On narrow screens actions move under the title and collapse into the more menu first.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `title` | `Content` | — |  |
| `subtitle` | `Content` | — |  |
| `status` | `Snippet` | — |  |
| `breadcrumbs` | `{ label, href? }[]` | — |  |
| `actions` | `Snippet` | — |  |
| `tabs` | `Snippet` | — |  |

**Existing behaviour to reuse (not its look):** gsm-ui `PageHeader.svelte`, `ServerIdentityHeader.svelte`; homeledger-web `FamilyPageHeader.svelte`.

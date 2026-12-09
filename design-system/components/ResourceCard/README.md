# ResourceCard
One manageable item in a library or list: a mod, a server, a tenant, a crate. `.uw-resource`: a 48px icon, title with status badges, "by" line, one-line description, a meta row (downloads, updated, version), and actions or a selection checkbox on the right. Selected: `aria-selected="true"` (accent border).

- Works in a `DataView` grid and as list rows. In dense lists drop the description.
- Badges carry state (Enabled, Update available); the meta row carries numbers. Don't repeat one in the other.
- One primary action per card at most; everything else behind the more button. Selection appears in an `ActionBar`.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `title` | `Content` | — |  |
| `icon` | `Snippet \| string` | — | Image URL or icon |
| `by` | `string` | — |  |
| `description` | `Content` | — |  |
| `meta` | `Snippet` | — |  |
| `badges` | `Snippet` | — |  |
| `actions` | `Snippet` | — |  |
| `selected` | `boolean` | — | Bindable; shows the checkbox |

**Existing behaviour to reuse (not its look):** gsm-mc-beta-ui `ModCard.svelte`, `discover/ResultCard.svelte`, `library/ModStatus.svelte`; gsm-ui `ServerListCard.svelte`, `TenantListCard.svelte`.

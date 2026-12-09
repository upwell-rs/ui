# DescriptionList
Facts about one thing as key-value pairs: IDs, dates, owners, labels. `.uw-dl` (`<dl>`): keys in `text-muted` on the left, values on the right; `--stacked` puts key above value in an auto-fill grid for dashboards. Labels/tags of the form `key=value` use `.uw-label-pair`.

- IDs and technical values in mono, copyable on hover.
- Empty values show "—", never a blank.
- Group long lists under small headings; more than ~12 pairs wants sections.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `{ term, value, mono?, copy? }[]` | — |  |
| `layout` | `'inline' \| 'stacked'` | 'inline' |  |

**Existing behaviour to reuse (not its look):** gsm-ui `ServerLabels.svelte`, `ServerAudit.svelte`, `ServerSchemaRef.svelte`.

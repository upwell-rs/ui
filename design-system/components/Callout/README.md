# Callout
A boxed aside in docs and blog posts; `.uw-callout` with an 18px icon, a `__title` and a paragraph.

| Modifier | Title | Icon |
|---|---|---|
| (none) | Note | info |
| `--info` | Info | info |
| `--success` | Tip | check |
| `--warning` | Pre-1.0, Deprecated, Breaking | triangle |
| `--danger` | Security, Danger | x-circle |

- Use sparingly: one or two per page section. If everything is a callout, nothing is.
- Keep to 1–3 sentences. Title is one or two words, no colon.
- Maps 1:1 to upwell-docs' existing `tone-*` tokens, so the current components only need the new values.

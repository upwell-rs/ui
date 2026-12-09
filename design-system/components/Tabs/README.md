# Tabs
Alternative versions of the same content, one shown at a time: two protocols, two setups, Overview/Settings in an app. `.uw-tabs__list` (`role="tablist"`, bottom hairline) of `__tab`s; the selected one gets `aria-selected="true"` and a 2px `accent` underline.

- Labels are short nouns. 2–6 tabs; more means the content wants separate pages.
- Arrow keys move between tabs, Home/End to the ends. Remember the choice across a page when the same tab set repeats (e.g. every "HTTP vs RPC" example follows the reader's first pick).
- For code variants use `CodeTabs`, which puts the tabs in the code block's bar.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `labels` | `string[]` | — |  |
| `panels` | `Snippet[]` | — | One per label, matched by position |
| `initial` | `string` | first |  |
| `syncKey` | `string` | — | Tab sets with the same key switch together |

**Existing behaviour to reuse (not its look):** upwell-docs `Tabs.svelte`.

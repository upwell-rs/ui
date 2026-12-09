# ChangePlan
A review of what an action will do before it's run: publishing, importing, applying config. Summary tiles (`.uw-plan__tile`, only for counts that aren't zero; `data-tone="warning"` for ones that need attention) over a list of changes (`.uw-change`, `data-op="add|update|remove"` with +, ~, − markers and a mono detail like "0.6.1 → 0.6.2").

- Shown in a `Dialog` or page before the confirm button, which names the action ("Publish 17 changes").
- Group long lists by kind; collapse groups over ~20 items.
- Markers are symbols plus colour, so they read without colour.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `summary` | `{ value, label, tone? }[]` | — |  |
| `changes` | `{ op, name, detail? }[]` | — |  |
| `group` | `(c) => string` | — |  |

**Existing behaviour to reuse (not its look):** gsm-mc-beta-ui `publish/PlanSummary.svelte`, `ModPlanCard`, `ConfigPlanCard`, `plan/PlanDialog.svelte`, `jars/review.ts`.

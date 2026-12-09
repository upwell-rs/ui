# Settings
Settings pages built from sections (`.uw-settings`: title, one-line description) of rows (`.uw-setting`: label and help on the left, the control on the right). Destructive actions live in a final `--danger` section.

- Controls: `Switch` for on/off (applies immediately), `Select`/`SegmentedControl` for choices, a secondary `Button` that opens a `Dialog` for anything complex.
- Settings save as they change, confirmed with a `Toast`; no global Save button. Forms that do need one put it at the section's bottom right.
- Danger zone: red title and border, each action explains its consequence and confirms with a `Dialog` that names the thing ("Delete workspace "news"?").

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `title` | `Content` | — | Section |
| `description` | `Content` | — |  |
| `danger` | `boolean` | false |  |
| `children` | `Snippet` | — | SettingRows |

**Existing behaviour to reuse (not its look):** homeledger-web `HouseholdSettingsCard.svelte`, `MemberSettingsCard.svelte`, `LeaveHouseholdCard.svelte`, `ProfileEditor.svelte`.

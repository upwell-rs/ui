# StepFlow
A guided flow split into a few steps: onboarding, a project generator. A segmented progress row (`.uw-steps`, one bar and numbered label per step: `done`, `current` or upcoming) above the step's title, description and content, with Back / Continue in `__actions`.

- 3–5 steps. Labels are 1–2 word nouns ("Protocol", "Review").
- Steps stay mounted so typed input survives Back. The parent owns the data and gates Continue with `canContinue`. If Continue can't proceed, show why instead of disabling it.
- Last step's primary action names the outcome ("Create project"). Back is `--ghost` and hidden on step 1.
- Put `current` in the URL so refresh and the browser's Back button work.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `steps` | `StepFlowStep[]` | — | `{ id, label, description?, content, when?, canContinue? }` |
| `current` | `string` | first id | Bindable step id |
| `oncomplete` | `() => void` | — |  |
| `finishLabel` | `string` | 'Finish' | Last step's button |

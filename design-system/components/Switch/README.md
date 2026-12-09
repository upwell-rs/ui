# Switch
An on/off setting that applies immediately: live reload, notifications, telemetry. `<button class="uw-switch" role="switch" aria-checked>` with a `__track` and the label.

- Off: `surface-sunken` track with a `border-strong` ring and a `text-muted` knob. On: `accent` track, `on-accent` knob. Position and colour both change, so state doesn't depend on colour alone.
- The label names the setting, not the action ("Live reload", not "Turn on live reload"). Never put "On/Off" text next to it.
- If the change can fail (a server call), flip optimistically and roll back with a `Toast` on error.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `checked` | `boolean` | false | Bindable |
| `label` | `Content` | — |  |
| `description` | `Content` | — |  |
| `onchange` | `(checked) => void` | — |  |

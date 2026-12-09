# CodeTabs
One code block with several variants switched in its bar: `cargo add` vs `Cargo.toml`, `bun` vs `npm`, Linux vs macOS. `.uw-code.uw-code--tabs` whose `__bar` holds `__tab` buttons (mono, accent underline) and the copy button.

- Tabs with the same labels sync across the page and are remembered (`localStorage`), so a reader who picks `bun` sees `bun` everywhere.
- Copy copies the visible variant only.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `tabs` | `{ label, code, lang }[]` | — |  |
| `syncKey` | `string` | label set |  |

**Existing behaviour to reuse (not its look):** upwell-docs `Tabs.svelte` + `PackageInstall.svelte`.

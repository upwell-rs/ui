# PackageInstall
The `cargo add` line for a crate with its features, as a terminal `CodeBlock` with a features footer (`.uw-install__features`) listing each feature as a mono `Tag` and noting implied ones.

- No version in the command by default (`cargo add` resolves the newest); `pin` prints the exact version the page documents.
- Pair with `CodeTabs` when a `Cargo.toml` snippet is also useful.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `crate` | `string` | framework crate |  |
| `features` | `string[]` | [] |  |
| `pin` | `boolean` | false |  |
| `version` | `string` | — |  |

**Existing behaviour to reuse (not its look):** upwell-docs `PackageInstall.svelte`.

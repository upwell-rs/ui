# SymbolMembers
Rust API reference blocks: a symbol's signature (`.uw-signature`, mono on `surface-sunken`, coloured with the `lens-*` tokens) and its members list (`.uw-members`): kind label, linked signature, one-line doc, and badges for required features or deprecation.

- Signatures come from rustdoc output at build time, never hand-written. Long signatures wrap at commas with a hanging indent.
- Members are grouped by kind (methods, associated functions, constants, types, fields, variants) and link to their anchors.
- Pages can list `only` some members or all `except` those covered in prose.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `title` | `string` | 'Members' |  |
| `only / except` | `string[]` | — |  |
| `kinds` | `MemberKind[]` | all |  |

**Existing behaviour to reuse (not its look):** upwell-docs `RustSignature.svelte`, `SymbolSignature.svelte`, `SymbolMembers.svelte`, `SymbolMemberRow.svelte`, `SymbolMeta.svelte`, `SymbolImpls.svelte`.

# Example
Several code blocks that together make one worked example (a source file and its config). `<figure class="uw-example">` with a caption and stacked `CodeBlock`s, each with its file name.

- Order files by how a reader would create them.
- Symbols in one file link to their use in the others where the build can resolve them.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `title` | `string` | — | Caption |
| `children` | `Snippet` | — | CodeBlocks |

**Existing behaviour to reuse (not its look):** upwell-docs `Example.svelte`.

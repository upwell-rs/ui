# Composer
The message input at the bottom of a conversation: attach, an auto-growing textarea (up to ~8 lines, then scroll), send. Under it, a typing line (`__typing`) with three soft dots: "Anna is typing", "Anna and Jonas are typing", "Several people are typing".

- Enter sends, Shift+Enter adds a line. Send is an `IconButton` in `accent`; empty input doesn't send.
- Placeholder names where the message goes ("Message #general").
- Drafts are kept per conversation. Pasted images attach as previews above the box.
- The typing line reserves its height so the conversation doesn't jump.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `value` | `string` | '' | Bindable |
| `placeholder` | `string` | — |  |
| `onsend` | `(text, files) => void` | — |  |
| `typing` | `string[]` | [] | Names |
| `ontyping` | `() => void` | — | Throttled |

**Existing behaviour to reuse (not its look):** voxa-web `MessageInput.svelte`, `TypingIndicator.svelte`.

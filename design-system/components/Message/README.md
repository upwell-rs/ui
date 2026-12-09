# Message
One chat message: avatar with presence, author, time, body. Consecutive messages from the same author within ~5 minutes group under the first (`--grouped`: no avatar or name, time shown on hover). `.uw-day-divider` separates days.

- Everyone's messages align left, own included; no bubbles. That keeps long technical threads readable and code blocks full width.
- Mentions of the reader: `--mention` (faint signal-orange tint and edge).
- States: `pending` (body in `text-subtle` until confirmed), `failed` (danger text + Retry).
- Body supports markdown: inline code, `CodeBlock`s, links with previews, images in a small `Gallery`.
- Hover shows a small toolbar (react, reply, more) at the top right.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `author` | `{ name, avatar?, presence? }` | — |  |
| `timestamp` | `Date` | — |  |
| `body` | `Content` | — |  |
| `grouped` | `boolean` | false |  |
| `state` | `'sent' \| 'pending' \| 'failed'` | 'sent' |  |
| `mention` | `boolean` | false |  |

**Existing behaviour to reuse (not its look):** voxa-web `MessageBubble.svelte`, `MemberItem.svelte`; voxa desktop-app `components/message_bubble.rs`, `content/chat_area.rs`.

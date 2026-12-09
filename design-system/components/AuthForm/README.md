# AuthForm
Sign in, sign up and accept-invite screens. `.uw-auth`: a centred 380px card with the mark, a title ("Sign in to upwell"), one subtitle line, SSO buttons first, an "or" divider, the form, one primary button, and a footer link.

- One primary action. SSO and passkeys come before passwords when offered.
- Errors appear under the field they concern. Failed sign-ins say "Email or password is incorrect" (never which one).
- Autocomplete attributes on every field; show/hide toggle on passwords; never block paste.
- Invite flow: name who invited them and to what, then the same form.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `mode` | `'sign-in' \| 'sign-up' \| 'invite'` | 'sign-in' |  |
| `providers` | `{ id, label, icon }[]` | [] | SSO |
| `onsubmit` | `(data) => Promise` | — |  |
| `error` | `string` | — |  |

**Existing behaviour to reuse (not its look):** homeledger-web `AuthForm.svelte`, `InviteFlow.svelte`.

# FormRelay examples

Working examples for [FormRelay](https://www.useformrelay.com) — a form backend for people who build sites with AI. Point any HTML form at FormRelay and every submission gets emailed to you, stored in a private inbox, and filtered for spam. No backend, no SMTP, no DNS setup.

**MCP is built in**, so Claude Code and Cursor can create forms and wire them into your site from chat. If your builder can't run MCP (Lovable, Bolt, v0, Replit), paste one of the [ready-made prompts](./prompts) instead.

## Quick start

1. Get a free access key at [useformrelay.com](https://www.useformrelay.com) (or let your agent create one over MCP).
2. Point your form's `action` at `https://www.useformrelay.com/submit` and add your key as a hidden `access_key` field.
3. That's it. Submissions hit your email.

```html
<form action="https://www.useformrelay.com/submit" method="POST">
  <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY">
  <input type="text" name="name" required>
  <input type="email" name="email" required>
  <textarea name="message"></textarea>
  <button type="submit">Send</button>
</form>
```

## What's in here

| Folder | For |
| --- | --- |
| [`html/`](./html) | Plain HTML — drop it on any static site |
| [`react/`](./react) | A React contact form component |
| [`mcp/`](./mcp) | Connect Claude Code / Cursor over MCP |
| [`prompts/`](./prompts) | Copy-paste prompts for Lovable, Bolt, v0, Replit |
| [`wordpress/`](./wordpress) | WordPress without a plugin |

## Optional fields

Drop any of these into your form to change behavior:

| Field | Effect |
| --- | --- |
| `subject` | Sets the notification email subject |
| `redirect` | Absolute URL to send the visitor to after submitting |
| `email` | If present, replying to the notification goes straight to the sender |
| `botcheck` | Honeypot — render it hidden and empty; bots that fill it get dropped |

Full docs: [useformrelay.com/docs](https://www.useformrelay.com/docs) · Agent guide: [useformrelay.com/llms.txt](https://www.useformrelay.com/llms.txt)

## License

MIT — use these however you want.

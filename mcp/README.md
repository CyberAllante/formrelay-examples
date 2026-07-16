# FormRelay over MCP (Claude Code, Cursor, Windsurf)

FormRelay ships an MCP server, so your coding agent can create forms, wire them into your site, and read submissions from chat.

## Claude Code

```bash
claude mcp add --transport http formrelay https://www.useformrelay.com/mcp
```

## Cursor

Add to `.cursor/mcp.json`:

```json
{ "mcpServers": { "formrelay": { "url": "https://www.useformrelay.com/mcp" } } }
```

## Then just ask

```
my contact form doesn't send anywhere. hook it up, submissions to me@mybusiness.com
```

Your agent calls `create_form`, gets a key + paste-ready HTML, and wires it into your existing markup. It can read your leads back later, too.

**Have an account?** Your personal MCP link (on the Connect page in the app) is signed in as you — it adds `list_forms`, `update_form`, and `get_submissions` so your agent can manage forms and read submissions across your whole account.

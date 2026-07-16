# Bolt (bolt.new) prompt

Bolt can not run MCP, so paste this into its chat. It wires FormRelay into whatever contact form you have (or builds one).

```
Make my contact form actually send. Point the form's action at
https://www.useformrelay.com/submit with method POST, and add a hidden
input named "access_key" with the value YOUR_ACCESS_KEY. Keep my existing
fields (name, email, message). Add a hidden checkbox named "botcheck"
with style display:none as a spam honeypot. On submit, show a simple
"thanks, we got your message" state. Don't build a backend — FormRelay
handles delivery.
```

Get YOUR_ACCESS_KEY free at https://www.useformrelay.com

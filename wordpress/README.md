# FormRelay on WordPress (no plugin)

You don't need a plugin. You need a Custom HTML block.

1. Get a free access key at https://www.useformrelay.com
2. In the page editor, add a block, search **Custom HTML**, and paste:

```html
<form action="https://www.useformrelay.com/submit" method="POST">
  <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY">
  <input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">
  <input type="text" name="name" placeholder="Name" required>
  <input type="email" name="email" placeholder="Email" required>
  <textarea name="message" placeholder="Message"></textarea>
  <button type="submit">Send</button>
</form>
```

3. Update the page. Submit it once yourself to see it land in your email.

Using **Elementor or Divi**? Same idea — drop the snippet into their HTML widget. Already have a contact form? Just point its action URL at `https://www.useformrelay.com/submit` and add the hidden `access_key`. The field names are compatible with web3forms and Formspree, so migrating is usually one line.

// A contact form that posts to FormRelay. No backend needed.
// Get a free access key at https://www.useformrelay.com
import { useState } from "react";

const ACCESS_KEY = "YOUR_ACCESS_KEY";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.target));
    data.access_key = ACCESS_KEY;

    const res = await fetch("https://www.useformrelay.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    setStatus(res.ok ? "sent" : "error");
  }

  if (status === "sent") return <p>Thanks — we got your message.</p>;

  return (
    <form onSubmit={handleSubmit}>
      {/* honeypot */}
      <input type="checkbox" name="botcheck" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
      <input type="text" name="name" placeholder="Your name" required />
      <input type="email" name="email" placeholder="you@example.com" required />
      <textarea name="message" placeholder="What's up?" />
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send"}
      </button>
      {status === "error" && <p>Something went wrong. Try again.</p>}
    </form>
  );
}

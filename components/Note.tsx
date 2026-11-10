"use client";

import { person } from "@/lib/content";
import { readUtm } from "@/lib/utm";
import { FormEvent, useState } from "react";

export function NoteDock() {
  const [open, setOpen] = useState(false);

  return (
    <div className="dock">
      {open ? (
        <div className="panel">
          <NoteForm onClose={() => setOpen(false)} />
        </div>
      ) : null}
      <button
        className="btn btn-fill"
        type="button"
        aria-label={open ? "Close message form" : "Write a message"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "Close" : "Write a message"}
      </button>
    </div>
  );
}

function NoteForm({ onClose }: { onClose?: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [secret, setSecret] = useState("");
  const [show, setShow] = useState(false);
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [sending, setSending] = useState(false);

  const validate = () => {
    if (!name.trim() || !email.includes("@") || body.trim().length < 8) {
      setError("Name, a real email, and a note of at least 8 characters.");
      return false;
    }
    setError("");
    return true;
  };

  const send = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!validate()) return;
    await commit();
  };

  const commit = async () => {
    setSending(true);
    setError("");
    try {
      const utm = readUtm();
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          secret: secret || undefined,
          body,
          utm,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to save note");
      }

      setOk(`✓ Note saved in database! I will follow up with you at ${email}.`);
      setName("");
      setEmail("");
      setSecret("");
      setBody("");
      if (onClose) {
        setTimeout(() => onClose(), 2500);
      }
    } catch (err: unknown) {
      console.error(err);
      setError("Failed to save to database. You can try again or open your email client.");
    } finally {
      setSending(false);
    }
  };

  const openMailto = () => {
    const utm = readUtm();
    const extra = Object.keys(utm).length ? `\n\nutm: ${JSON.stringify(utm)}` : "";
    const subject = encodeURIComponent(`Portfolio note from ${name || "Visitor"}`);
    const mailBody = encodeURIComponent(`${body}${extra}\n\nfrom: ${email}${secret ? `\ngate: ${secret}` : ""}`);
    window.location.href = `mailto:${person.email}?subject=${subject}&body=${mailBody}`;
  };

  return (
    <>
      <form className="form" onSubmit={send}>
        <div className="field">
          <label htmlFor="note-name">Name</label>
          <input
            id="note-name"
            aria-label="Your name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </div>
        <div className="field">
          <label htmlFor="note-email">Email</label>
          <input
            id="note-email"
            type="email"
            aria-label="Your email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>
        <div className="field">
          <label htmlFor="note-secret">Optional gate phrase</label>
          <div className="pw-wrap">
            <input
              id="note-secret"
              type={show ? "text" : "password"}
              aria-label="Optional gate phrase"
              placeholder="Optional phrase"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              autoComplete="off"
            />
            <button
              className="btn"
              type="button"
              aria-label={show ? "Hide gate phrase" : "Show gate phrase"}
              onClick={() => setShow((v) => !v)}
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>
        </div>
        <div className="field">
          <label htmlFor="note-body">Note</label>
          <textarea
            id="note-body"
            rows={4}
            aria-label="Your note or message"
            placeholder="Type your message (min 8 characters)..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>
        {error ? <p className="err-msg">{error}</p> : null}
        {ok ? (
          <div
            style={{
              padding: "0.75rem 0.9rem",
              background: "rgb(95 191 122 / 0.12)",
              border: "1px solid var(--ok)",
              borderRadius: "4px",
              margin: "0.8rem 0",
            }}
          >
            <p className="ok-msg" style={{ margin: 0, fontWeight: 500 }}>
              {ok}
            </p>
          </div>
        ) : null}
        <div style={{ display: "flex", gap: "0.8rem", alignItems: "center", marginTop: "0.5rem" }}>
          <button
            className="btn btn-fill"
            type="submit"
            disabled={sending}
            aria-label="Send message"
          >
            {sending ? "Sending..." : "Send note"}
          </button>
          <button
            className="btn"
            type="button"
            disabled={sending}
            style={{ fontSize: "0.72rem", color: "var(--mute)" }}
            onClick={openMailto}
          >
            Open mail client
          </button>
        </div>
      </form>
    </>
  );
}

export function NoteSection() {
  return (
    <section id="contact" aria-label="Contact Section">
      <p className="kicker">Contact</p>
      <h2>Email me.</h2>
      <p className="lede">
        <a className="email-xl" href={`mailto:${person.email}`} aria-label={`Send email to ${person.email}`}>
          {person.email}
        </a>
      </p>
      <p className="lede">{person.availability}</p>
      <NoteForm />
    </section>
  );
}

import { getMessages } from "@/lib/db";
import { notFound } from "next/navigation";

const INBOX_KEY = process.env.INBOX_KEY ?? "inbox2025";

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

const statusColors: Record<string, string> = {
  new: "#22c55e",
  read: "#60a5fa",
  replied: "#a78bfa",
};

export default async function InboxPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  if (params.key !== INBOX_KEY) {
    notFound();
  }

  const messages = getMessages();

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "var(--bg, #0a0a0a)",
        color: "var(--fg, #ededed)",
        fontFamily: "var(--font-mono, monospace)",
        padding: "2rem 1rem",
        maxWidth: 860,
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "1rem",
          marginBottom: "2rem",
          flexWrap: "wrap",
        }}
      >
        <h1 style={{ fontSize: "1.25rem", fontWeight: 700, margin: 0 }}>
          Inbox
        </h1>
        <span
          style={{
            fontSize: "0.75rem",
            color: "#666",
            background: "#111",
            border: "1px solid #222",
            borderRadius: 4,
            padding: "0.15rem 0.5rem",
          }}
        >
          {messages.length} message{messages.length !== 1 ? "s" : ""}
        </span>
        <a
          href="/"
          style={{
            marginLeft: "auto",
            fontSize: "0.75rem",
            color: "#666",
            textDecoration: "none",
          }}
        >
          back to site
        </a>
      </div>

      {messages.length === 0 ? (
        <p style={{ color: "#555", fontSize: "0.875rem" }}>No messages yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {messages.map((msg) => (
            <article
              key={msg.id}
              style={{
                background: "#111",
                border: "1px solid #222",
                borderRadius: 8,
                padding: "1.25rem 1.5rem",
                position: "relative",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: "1rem",
                  right: "1rem",
                  fontSize: "0.65rem",
                  color: statusColors[msg.status] ?? "#888",
                  border: `1px solid ${statusColors[msg.status] ?? "#444"}`,
                  borderRadius: 99,
                  padding: "0.1rem 0.5rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {msg.status}
              </span>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem 1.5rem",
                  marginBottom: "0.75rem",
                  alignItems: "baseline",
                }}
              >
                <span style={{ fontWeight: 600, fontSize: "0.95rem" }}>
                  {msg.name}
                </span>
                <a
                  href={`mailto:${msg.email}`}
                  style={{
                    color: "#888",
                    fontSize: "0.8rem",
                    textDecoration: "none",
                  }}
                >
                  {msg.email}
                </a>
                <span
                  style={{
                    color: "#555",
                    fontSize: "0.75rem",
                    marginLeft: "auto",
                  }}
                >
                  {formatDate(msg.createdAt)}
                </span>
              </div>

              {msg.secret && (
                <p
                  style={{
                    fontSize: "0.75rem",
                    color: "#a78bfa",
                    margin: "0 0 0.5rem",
                    fontStyle: "italic",
                  }}
                >
                  gate: {msg.secret}
                </p>
              )}

              <p
                style={{
                  fontSize: "0.875rem",
                  lineHeight: 1.7,
                  color: "#ccc",
                  margin: 0,
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                {msg.body}
              </p>

              <div
                style={{
                  marginTop: "0.75rem",
                  paddingTop: "0.5rem",
                  borderTop: "1px solid #1a1a1a",
                  fontSize: "0.65rem",
                  color: "#444",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem 1.5rem",
                }}
              >
                <span>ID: {msg.id}</span>
                {msg.ip && <span>IP: {msg.ip}</span>}
                {msg.userAgent && (
                  <span
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      maxWidth: 320,
                    }}
                    title={msg.userAgent}
                  >
                    UA: {msg.userAgent.slice(0, 60)}{msg.userAgent.length > 60 ? "..." : ""}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

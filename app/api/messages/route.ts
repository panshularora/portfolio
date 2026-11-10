import { getMessages, saveMessage } from "@/lib/db";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { name, email, secret, body, utm } = data || {};

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return Response.json(
        { success: false, error: "Please provide your name (at least 2 characters)." },
        { status: 400 },
      );
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return Response.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    if (!body || typeof body !== "string" || body.trim().length < 5) {
      return Response.json(
        { success: false, error: "Please write a message with at least 5 characters." },
        { status: 400 },
      );
    }

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const userAgent = req.headers.get("user-agent") || "unknown";

    const saved = saveMessage({
      name: name.trim(),
      email: email.trim(),
      secret: typeof secret === "string" ? secret.trim() : undefined,
      body: body.trim(),
      utm: utm && typeof utm === "object" ? utm : undefined,
      userAgent,
      ip,
    });

    // Optional notification: Discord Webhook
    const discordWebhook = process.env.DISCORD_WEBHOOK_URL;
    if (discordWebhook) {
      fetch(discordWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: `📬 **New Portfolio Message from ${saved.name}**\n**Email**: \`${saved.email}\`\n${saved.secret ? `**Gate phrase**: ||${saved.secret}||\n` : ""}**Message**:\n> ${saved.body.replace(/\n/g, "\n> ")}`,
        }),
      }).catch((e) => console.error("Discord notification error:", e));
    }

    // Optional notification: Resend API
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio <onboarding@resend.dev>",
          to: ["panshularora2@gmail.com"],
          reply_to: saved.email,
          subject: `Portfolio Message from ${saved.name}`,
          text: `From: ${saved.name} (${saved.email})\n${saved.secret ? `Gate: ${saved.secret}\n` : ""}\nMessage:\n${saved.body}`,
        }),
      }).catch((e) => console.error("Resend email error:", e));
    }

    return Response.json(
      {
        success: true,
        message: "Message received and saved to database.",
        id: saved.id,
      },
      { status: 201 },
    );
  } catch (err: unknown) {
    console.error("API /api/messages error:", err);
    return Response.json(
      { success: false, error: "Failed to process message." },
      { status: 500 },
    );
  }
}

export async function GET() {
  const messages = getMessages();
  return Response.json({
    count: messages.length,
    messages,
  });
}

import fs from "fs";
import path from "path";

export type ContactMessage = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  secret?: string;
  body: string;
  utm?: Record<string, string>;
  userAgent?: string;
  ip?: string;
  status: "new" | "read" | "replied";
};

const DATA_DIR = path.join(process.cwd(), "data");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(MESSAGES_FILE)) {
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

export function getMessages(): ContactMessage[] {
  try {
    ensureDataDir();
    const raw = fs.readFileSync(MESSAGES_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch (err) {
    console.error("Error reading messages database:", err);
    return [];
  }
}

export function saveMessage(data: {
  name: string;
  email: string;
  secret?: string;
  body: string;
  utm?: Record<string, string>;
  userAgent?: string;
  ip?: string;
}): ContactMessage {
  ensureDataDir();

  const current = getMessages();
  const newMsg: ContactMessage = {
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    name: data.name.trim(),
    email: data.email.trim(),
    secret: data.secret?.trim() || undefined,
    body: data.body.trim(),
    utm: data.utm,
    userAgent: data.userAgent,
    ip: data.ip,
    status: "new",
  };

  current.unshift(newMsg);

  try {
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(current, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing message to database:", err);
    throw new Error("Failed to save message to database");
  }

  return newMsg;
}

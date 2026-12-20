import { messages } from "@/data/catalog";

function parseBody(body) {
  if (!body) return {};
  if (typeof body === "string") {
    try {
      return JSON.parse(body);
    } catch {
      return null;
    }
  }
  return body;
}

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(messages);
  }
  if (req.method === "POST") {
    const payload = parseBody(req.body);
    const name = typeof payload?.name === "string" ? payload.name.trim() : "";
    const email = typeof payload?.email === "string" ? payload.email.trim() : "";
    const message = typeof payload?.message === "string" ? payload.message.trim() : "";
    if (!payload || !name || !email || !message) {
      return res.status(400).json({
        error: "Name, email, and message are required.",
      });
    }
    const entry = {
      id: Date.now(),
      name,
      email,
      subject: String(payload.subject || "").trim(),
      message,
      createdAt: new Date().toISOString(),
    };
    messages.push(entry);
    return res.status(201).json(entry);
  }
  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: "Method not allowed" });
}

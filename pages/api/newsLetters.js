import { newsLetters } from "@/data/catalog";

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
    return res.status(200).json(newsLetters);
  }
  if (req.method === "POST") {
    const payload = parseBody(req.body);
    const email = typeof payload?.email === "string" ? payload.email.trim() : "";
    if (!payload || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "A valid email address is required." });
    }
    const entry = {
      id: Date.now(),
      email,
      createdAt: new Date().toISOString(),
    };
    newsLetters.push(entry);
    return res.status(201).json(entry);
  }
  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: "Method not allowed" });
}

import { reservations } from "@/data/catalog";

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
    return res.status(200).json(reservations);
  }
  if (req.method === "POST") {
    const payload = parseBody(req.body);
    const name = typeof payload?.name === "string" ? payload.name.trim() : "";
    if (!payload || !name) {
      return res.status(400).json({ error: "Guest name is required." });
    }
    const entry = {
      id: Date.now(),
      name,
      emailOrPhone: String(payload.emailOrPhone || "").trim(),
      date: String(payload.date || ""),
      time: String(payload.time || ""),
      person: String(payload.person || "2"),
      seating: String(payload.seating || "Sunlit Window Counter"),
      notes: String(payload.notes || "").trim(),
      createdAt: new Date().toISOString(),
    };
    reservations.push(entry);
    return res.status(201).json(entry);
  }
  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: "Method not allowed" });
}

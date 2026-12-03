import { getReactions } from "./_db.js";

const EMOJIS = ["😊", "🥰", "😳", "🙈", "😏"]; // keep in sync with src/config.js

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method not allowed" });
  const { name = "", emoji = "", note = "" } = req.body || {};
  if (!EMOJIS.includes(emoji)) return res.status(400).json({ error: "bad emoji" });
  try {
    const reactions = await getReactions();
    await reactions.insertOne({
      name: String(name).slice(0, 24),
      emoji,
      note: String(note).slice(0, 280),
      createdAt: new Date(),
    });
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "server error" });
  }
}

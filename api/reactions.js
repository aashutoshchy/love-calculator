import { getReactions, nepalTime } from "./_db.js";

export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "method not allowed" });
  const { name = "", emoji = "", note = "" } = req.body || {};
  if (typeof emoji !== "string" || emoji.length < 1 || emoji.length > 16)
    return res.status(400).json({ error: "bad emoji" });
  try {
    const reactions = await getReactions();
    await reactions.insertOne({
      name: String(name).slice(0, 24),
      emoji,
      note: String(note).slice(0, 280),
      createdAt: new Date(),
      sentAtNepal: nepalTime(),
    });
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "server error" });
  }
}

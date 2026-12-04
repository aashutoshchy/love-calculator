import { authed, esc, getReactions, nepalTime } from "./_db.js";

// Private page: /admin?key=YOUR_ADMIN_KEY
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (!authed(req.query.key)) return res.status(401).send("Nope 🙈");
  try {
    const reactions = await getReactions();
    const rows = await reactions
      .find()
      .sort({ createdAt: -1 })
      .limit(200)
      .toArray();
    const items = rows
      .map(
        (r) =>
          `<li><b>${esc(r.emoji)} ${esc(r.name) || "(no name)"}</b> <small>${esc(nepalTime(r.createdAt))} NPT</small>${r.note ? `<p>${esc(r.note)}</p>` : ""}</li>`,
      )
      .join("");
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.status(200)
      .send(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Reactions 💌</title>
<style>body{font-family:system-ui;background:#ffd1dc;color:#3b4a6b;max-width:480px;margin:0 auto;padding:20px}
li{list-style:none;background:#fff;border-radius:20px;padding:14px 18px;margin:12px 0}small{color:#8fa}p{margin:6px 0 0}</style>
<h1>Her reactions 💌</h1>${items || "<p>Nothing yet. Patience 😌</p>"}`);
  } catch (e) {
    console.error(e);
    res.status(500).send("Couldn't reach the database 🥲");
  }
}

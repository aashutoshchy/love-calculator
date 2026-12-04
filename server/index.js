// Tiny backend: saves her reaction to MongoDB and shows it on a private /admin page.
import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { MongoClient } from "mongodb";

const nepalTime = (d = new Date()) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kathmandu",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  })
    .format(d)
    .replace(",", "");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3001;
const ADMIN_KEY = process.env.ADMIN_KEY || ""; // empty = /admin is disabled

// Local: MongoDB on your computer (the same one Compass connects to).
// Online: set MONGODB_URI in .env to a free MongoDB Atlas connection string.
const client = new MongoClient(
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017",
  { serverSelectionTimeoutMS: 5000 },
);
try {
  await client.connect();
} catch (e) {
  console.error(
    "\n❌ Can't reach MongoDB. Is it running? Open Compass and check that it can connect, then try again.\n",
    e.message,
  );
  process.exit(1);
}
const reactions = client
  .db(process.env.MONGODB_DB || "love_calculator")
  .collection("reactions");
console.log("🍃 MongoDB connected");

const app = express();
app.set("trust proxy", 1);
app.use(express.json({ limit: "4kb" }));

// Simple spam guard: max 10 reactions per 10 minutes per visitor
const hits = new Map();
const tooMany = (ip) => {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 600000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 10;
};

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.post("/api/reactions", async (req, res) => {
  if (tooMany(req.ip)) return res.status(429).json({ error: "slow down" });
  const { name = "", emoji = "", note = "" } = req.body || {};
  if (typeof emoji !== "string" || emoji.length < 1 || emoji.length > 16)
    return res.status(400).json({ error: "bad emoji" });
  try {
    await reactions.insertOne({
      name: String(name).slice(0, 24),
      emoji,
      note: String(note).slice(0, 280),
      createdAt: new Date(),
      sentAtNepal: nepalTime(),
    });
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "server error" });
  }
});

// Private page: /admin?key=YOUR_ADMIN_KEY
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const authed = (key) => {
  const a = Buffer.from(String(key || ""));
  const b = Buffer.from(ADMIN_KEY);
  return (
    ADMIN_KEY !== "" && a.length === b.length && crypto.timingSafeEqual(a, b)
  );
};

app.get("/admin", async (req, res) => {
  res.set("Cache-Control", "no-store");
  if (!authed(req.query.key)) return res.status(401).send("Nope 🙈");
  const rows = await reactions
    .find()
    .sort({ createdAt: -1 })
    .limit(200)
    .toArray();
  const items = rows
    .map(
      (r) =>
        `<li><b>${esc(r.emoji)} ${esc(r.name) || "(no name)"}</b> <small>${esc(r.createdAt.toISOString().replace("T", " ").slice(0, 16))} UTC</small>${r.note ? `<p>${esc(r.note)}</p>` : ""}</li>`,
    )
    .join("");
  res.send(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Reactions 💌</title>
<style>body{font-family:system-ui;background:#ffd1dc;color:#3b4a6b;max-width:480px;margin:0 auto;padding:20px}
li{list-style:none;background:#fff;border-radius:20px;padding:14px 18px;margin:12px 0}small{color:#8fa}p{margin:6px 0 0}</style>
<h1>Her reactions 💌</h1>${items || "<p>Nothing yet. Patience 😌</p>"}`);
});

// Production: serve the built React app from the same server
const dist = path.join(__dirname, "../dist");
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^\/(?!api|admin).*/, (_req, res) =>
    res.sendFile(path.join(dist, "index.html")),
  );
}

app.listen(PORT, () =>
  console.log(`💌 server running on http://localhost:${PORT}`),
);

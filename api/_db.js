// Shared helpers for the Vercel functions (files starting with "_" are not public routes).
import crypto from "node:crypto";
import { MongoClient } from "mongodb";

let cached; // reuse the connection between requests
export async function getReactions() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set");
  if (!cached) {
    const client = new MongoClient(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    cached = client
      .connect()
      .then((c) =>
        c
          .db(process.env.MONGODB_DB || "love_calculator")
          .collection("reactions"),
      );
  }
  try {
    return await cached;
  } catch (e) {
    cached = undefined; // try again next time
    throw e;
  }
}

export const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

export function authed(key) {
  const admin = process.env.ADMIN_KEY || "";
  const a = Buffer.from(String(key || ""));
  const b = Buffer.from(admin);
  return admin !== "" && a.length === b.length && crypto.timingSafeEqual(a, b);
}

export const nepalTime = (d = new Date()) =>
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

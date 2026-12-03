// Talks to the backend. If the server is down, it just returns false (the site never breaks).
const BASE = import.meta.env.VITE_API_URL || "";

export async function sendReaction(payload) {
  try {
    const res = await fetch(`${BASE}/api/reactions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

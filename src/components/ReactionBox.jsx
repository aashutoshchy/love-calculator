import { useState } from "react";
import { motion } from "framer-motion";
import PillButton from "./PillButton";
import { sendReaction } from "../api";
import { reactionEmojis, text } from "../config";

// Lets her pick an emoji + optionally write a note. Saved to the database.
export default function ReactionBox({ herName }) {
  const [emoji, setEmoji] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const submit = async () => {
    if (!emoji || status === "sending") return;
    setStatus("sending");
    const ok = await sendReaction({ name: herName, emoji, note: note.trim() });
    setStatus(ok ? "sent" : "failed");
  };

  if (status === "sent") {
    return (
      <motion.p initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="font-heading text-lg font-bold">
        {text.sent}
      </motion.p>
    );
  }

  return (
    <div className="w-full rounded-3xl border border-white bg-white/70 p-4">
      <p className="mb-3 font-heading text-lg font-bold">{text.reactPrompt}</p>
      <div className="mb-3 flex justify-center gap-1.5">
        {reactionEmojis.map((e) => (
          <button
            key={e}
            type="button"
            aria-pressed={emoji === e}
            onClick={() => setEmoji(e)}
            className={`h-12 w-12 rounded-full text-2xl transition ${emoji === e ? "scale-110 bg-babypink ring-4 ring-babypink-deep/70" : "bg-white"}`}
          >
            {e}
          </button>
        ))}
      </div>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        maxLength={280}
        rows={3}
        placeholder={text.notePlaceholder}
        className="mb-3 w-full resize-none rounded-2xl border border-white bg-white/80 p-3 text-base font-semibold text-navy outline-none placeholder:text-navy/40 focus:ring-4 focus:ring-babypink-deep/70"
      />
      <PillButton onClick={submit} disabled={!emoji || status === "sending"}>
        {status === "sending" ? text.sending : text.send}
      </PillButton>
      {status === "failed" && <p className="mt-2 font-accent text-sm text-rose-500">{text.sendFailed}</p>}
    </div>
  );
}

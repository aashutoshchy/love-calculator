import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PillButton from "./PillButton";
import ReactionBox from "./ReactionBox";
import { finalMessage, text } from "../config";
import { icons } from "../icons";

export default function FinalScreen({ herName, runs = 0, onRestart, onHeart }) {
  const [open, setOpen] = useState(false);

  // The envelope opens by itself shortly after arriving (tap it to close/open again)
  useEffect(() => {
    const id = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <motion.button
        type="button"
        aria-label="heart"
        onClick={onHeart}
        className="select-none text-6xl"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        {icons.finalHeart}
      </motion.button>

      {/* Envelope: the flap rotates up around its top edge, then the letter fades in */}
      <div className="relative mt-16 w-full cursor-pointer" style={{ perspective: 900 }} onClick={() => setOpen((o) => !o)}>
        <motion.div
          className="absolute left-0 top-0 h-20 w-full origin-top c-env-flap"
          style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", zIndex: open ? 0 : 20 }}
          animate={{ rotateX: open ? 180 : 0 }}
          transition={{ duration: 0.6 }}
        />
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-12 z-30 text-3xl"
          animate={{ opacity: open ? 0 : 1 }}
        >
          {icons.envelope}
        </motion.span>
        <div className="relative flex min-h-[210px] items-center rounded-3xl c-env-body p-4">
          <motion.div
            className="w-full rounded-2xl c-letter p-5 shadow"
            initial={{ opacity: 0, y: 30 }}
            animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: open ? 0.45 : 0 }}
          >
            <p className="font-semibold leading-relaxed">{finalMessage}</p>
          </motion.div>
        </div>
      </div>

      <ReactionBox herName={herName} />

      <PillButton onClick={onRestart}>{text.recalculate}</PillButton>
      <p className="font-accent text-sm c-ink-soft">{text.hints[Math.min(runs, text.hints.length - 1)]}</p>
    </div>
  );
}

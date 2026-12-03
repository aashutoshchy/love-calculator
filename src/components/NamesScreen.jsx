import { useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import PillButton from "./PillButton";
import { YOUR_NAME, text } from "../config";

const ROW = "flex min-h-[56px] items-center gap-3 rounded-3xl border border-white bg-white/80 px-4 shadow-soft";

export default function NamesScreen({ herName, setHerName, onNext, onHeart }) {
  const [error, setError] = useState(false);
  const controls = useAnimationControls();

  const submit = (e) => {
    e.preventDefault();
    if (!herName.trim()) {
      // Empty name: shake the input and show the cute message
      setError(true);
      controls.start({ x: [0, -10, 10, -8, 8, 0], transition: { duration: 0.4 } });
      return;
    }
    onNext();
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <motion.button
        type="button"
        aria-label="heart"
        onClick={onHeart}
        className="mx-auto select-none text-5xl"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      >
        💞
      </motion.button>

      {/* Her name (editable). text-base = 16px, which stops iOS from zooming on focus. */}
      <label className="block">
        <span className="mb-1 ml-2 block font-heading text-lg font-bold">{text.yourNameLabel}</span>
        <motion.div animate={controls} className={`${ROW} focus-within:ring-4 focus-within:ring-babypink-deep/70`}>
          <span aria-hidden>💗</span>
          <input
            value={herName}
            onChange={(e) => { setHerName(e.target.value); setError(false); }}
            placeholder={text.namePlaceholder}
            maxLength={24}
            autoComplete="off"
            className="w-full bg-transparent py-3 text-base font-semibold text-navy outline-none placeholder:text-navy/40"
          />
        </motion.div>
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="ml-2 mt-2 font-accent text-sm text-rose-500"
            >
              {text.emptyError}
            </motion.p>
          )}
        </AnimatePresence>
      </label>

      {/* My name (read-only, from config) */}
      <label className="block">
        <span className="mb-1 ml-2 block font-heading text-lg font-bold">{text.myNameLabel}</span>
        <div className={ROW}>
          <span aria-hidden>💙</span>
          <input readOnly value={YOUR_NAME} className="w-full bg-transparent py-3 text-base font-semibold text-navy outline-none" />
          <span aria-hidden>🔒</span>
        </div>
        <span className="ml-2 mt-1 block font-accent text-sm text-navy/70">{text.lockNote}</span>
      </label>

      <PillButton type="submit" className="mx-auto">{text.calculate}</PillButton>
    </form>
  );
}

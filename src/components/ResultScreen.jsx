import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import confetti from "canvas-confetti";
import HeartMeter from "./HeartMeter";
import PillButton from "./PillButton";
import { YOUR_NAME, verdict, statLabels, text } from "../config";
import { pickStats } from "../pickStats";

const BAR_COLORS = ["c-bar1", "c-bar2", "c-bar3"];

// Pink, blue and green confetti: a center burst, then two side cannons
function burst() {
  const base = {
    colors: ["#F8DCE6", "#E8799F", "#7DB7E3", "#6BB58F", "#FEFAF3"],
    disableForReducedMotion: true,
  };
  confetti({ ...base, particleCount: 110, spread: 90, origin: { y: 0.55 } });
  setTimeout(() => {
    confetti({
      ...base,
      particleCount: 50,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.7 },
    });
    confetti({
      ...base,
      particleCount: 50,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.7 },
    });
  }, 250);
}

export default function ResultScreen({ herName, onNext, onHeart }) {
  // "almost" (99.9% glitch) -> "error" (popup, 2s) -> "done" (100% + confetti)
  const [phase, setPhase] = useState("almost");

  // Picked once when this screen opens, then kept the same across re-renders
  const [stats] = useState(() => pickStats(statLabels));

  useEffect(() => {
    const a = setTimeout(() => setPhase("error"), 1100);
    const b = setTimeout(() => {
      setPhase("done");
      burst();
    }, 3100);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  const done = phase === "done";
  const heading = text.resultHeading
    .replace("{HER_NAME}", herName)
    .replace("{YOUR_NAME}", YOUR_NAME);

  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <HeartMeter
        size={170}
        value={done ? 100 : 99.9}
        label={done ? "100%" : "99.9%"}
        glitch={!done}
        pulse={done}
        onClick={onHeart}
      />

      {/* Cute error popup (portaled to <body> so it covers the whole screen) */}
      {createPortal(
        <AnimatePresence>
          {phase === "error" && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center c-overlay p-6 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="max-w-xs c-card rounded-3xl p-6 text-center font-heading text-xl font-bold"
                initial={{ scale: 0.8, x: 0 }}
                animate={{ scale: 1, x: [0, -6, 6, -4, 0] }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                {text.errorPopup}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}

      {done && (
        <motion.div
          className="flex w-full flex-col items-center gap-5"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="font-heading text-3xl font-extrabold leading-tight">
            {heading}
          </h2>
          <p className="font-semibold c-ink-soft">{verdict}</p>

          {/* Animated stat bars */}
          <div className="w-full space-y-4 rounded-3xl c-box-pink p-4 text-left">
            {stats.map((s, i) => (
              <div key={s.name}>
                <div className="mb-2">
                  <p className="text-sm font-bold leading-tight">{s.name}</p>
                  <p className="mt-0.5 text-sm font-medium leading-snug c-ink-soft">
                    {s.caption}
                  </p>
                </div>
                <div className="h-3 overflow-hidden rounded-full c-track">
                  <motion.div
                    className={`h-full rounded-full ${BAR_COLORS[i % 3]}`}
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{
                      duration: 1.2,
                      delay: 0.3 + i * 0.35,
                      ease: "easeOut",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <PillButton onClick={onNext}>{text.seeMore}</PillButton>
        </motion.div>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import HeartMeter from "./HeartMeter";
import { factors } from "../config";

const TOTAL = 6000;   // total time on this screen (ms)
const COUNT_MS = 5000; // counter climbs 0 -> 99 over this time, then glitches
const STEP = 1000;     // a new factor appears every second
const FLICKER = [99, 88, 99, 69, 99, 96, 99, 73]; // glitchy numbers at the end

export default function CalculatingScreen({ herName, onDone, onHeart }) {
  const [t, setT] = useState(0); // elapsed ms
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  // One animation loop drives the counter, the factors and the hand-off to the result
  useEffect(() => {
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const elapsed = now - start;
      setT(elapsed);
      if (elapsed >= TOTAL) return doneRef.current();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const glitch = t >= COUNT_MS;
  // Squared curve = starts slow, speeds up
  const value = glitch ? FLICKER[Math.floor(t / 70) % FLICKER.length] : Math.floor(99 * (t / COUNT_MS) ** 2);
  const visible = Math.min(factors.length, Math.floor(t / STEP) + 1);

  return (
    <div className="flex flex-col items-center gap-6">
      <HeartMeter value={value} glitch={glitch} onClick={onHeart} />
      <ul className="flex w-full flex-col gap-3">
        {factors.slice(0, visible).map((f, i) => {
          const checked = t >= (i + 1) * STEP; // spinner for ~1s, then a green check
          return (
            <motion.li key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-3 text-sm font-bold">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                {checked ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 12 }}
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-mint-deep text-xs text-white"
                  >
                    ✓
                  </motion.span>
                ) : (
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-babyblue-deep border-t-transparent motion-reduce:animate-none" />
                )}
              </span>
              <span>{f.replaceAll("{HER_NAME}", herName)}</span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

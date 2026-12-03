import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import FloatingBackground from "./components/FloatingBackground";
import IntroScreen from "./components/IntroScreen";
import NamesScreen from "./components/NamesScreen";
import CalculatingScreen from "./components/CalculatingScreen";
import ResultScreen from "./components/ResultScreen";
import FinalScreen from "./components/FinalScreen";
import { text } from "./config";

export default function App() {
  // Screen state machine: "intro" | "names" | "calculating" | "result" | "final"
  const [screen, setScreen] = useState("intro");
  const [herName, setHerName] = useState("");
  const [egg, setEgg] = useState(false);
  const [runs, setRuns] = useState(0); // how many times she pressed Recalculate
  const taps = useRef([]);

  useEffect(() => { document.title = text.pageTitle; }, []);

  // Easter egg: 5 taps on any big heart within ~2.5 seconds
  const onHeart = useCallback(() => {
    const now = Date.now();
    taps.current = [...taps.current.filter((t) => now - t < 2500), now];
    if (taps.current.length >= 5) {
      taps.current = [];
      setEgg(true);
      setTimeout(() => setEgg(false), 2600);
    }
  }, []);

  // "  gIL  " -> "Gil"
  const name = herName.trim().replace(/\s+/g, " ").split(" ").map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");

  return (
    // reducedMotion="user" disables transform animations for people who ask for it
    <MotionConfig reducedMotion="user">
      <div className="bg-drift relative min-h-[100dvh] w-full overflow-x-hidden">
        <FloatingBackground />

        <main className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-md items-center px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(2rem,env(safe-area-inset-top))]">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              className="glass w-full rounded-3xl p-6 shadow-soft"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.4 }}
            >
              {screen === "intro" && <IntroScreen onNext={() => setScreen("names")} onHeart={onHeart} />}
              {screen === "names" && (
                <NamesScreen herName={herName} setHerName={setHerName} onNext={() => setScreen("calculating")} onHeart={onHeart} />
              )}
              {screen === "calculating" && <CalculatingScreen herName={name} onDone={() => setScreen("result")} onHeart={onHeart} />}
              {screen === "result" && <ResultScreen herName={name} onNext={() => setScreen("final")} onHeart={onHeart} />}
              {screen === "final" && <FinalScreen herName={name} runs={runs} onRestart={() => { setRuns((r) => r + 1); setScreen("intro"); }} onHeart={onHeart} />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Easter egg message */}
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4">
          <AnimatePresence>
            {egg && (
              <motion.div
                className="glass rounded-full px-5 py-3 font-accent text-sm text-navy shadow-soft"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: -30 }}
                exit={{ opacity: 0, y: -60 }}
                transition={{ duration: 0.6 }}
              >
                {text.easterEgg}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}

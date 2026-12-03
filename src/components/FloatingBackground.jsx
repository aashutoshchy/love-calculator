import { motion, useReducedMotion } from "framer-motion";
import { icons } from "../icons";

const ICONS = icons.floating;

// ~15 randomized floaters, generated once so they don't reshuffle on re-render
const ITEMS = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  icon: ICONS[i % ICONS.length],
  left: Math.random() * 95,
  top: Math.random() * 90,
  size: 14 + Math.random() * 22,
  duration: 16 + Math.random() * 16,
  delay: Math.random() * 12,
  opacity: 0.2 + Math.random() * 0.25,
  sway: 10 + Math.random() * 20,
}));

export default function FloatingBackground() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {reduce
        ? // Reduced motion: a few static, faint icons
          ITEMS.slice(0, 6).map((it) => (
            <span key={it.id} className="absolute" style={{ left: `${it.left}%`, top: `${it.top}%`, fontSize: it.size, opacity: it.opacity * 0.6 }}>
              {it.icon}
            </span>
          ))
        : ITEMS.map((it) => (
            <motion.span
              key={it.id}
              className="absolute -bottom-12"
              style={{ left: `${it.left}%`, fontSize: it.size }}
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: "-115vh", x: [0, it.sway, -it.sway, 0], opacity: [0, it.opacity, it.opacity, 0] }}
              transition={{
                y: { duration: it.duration, delay: it.delay, repeat: Infinity, ease: "linear" },
                x: { duration: it.duration / 2, delay: it.delay, repeat: Infinity, ease: "easeInOut" },
                opacity: { duration: it.duration, delay: it.delay, repeat: Infinity, ease: "linear" },
              }}
            >
              {it.icon}
            </motion.span>
          ))}
    </div>
  );
}

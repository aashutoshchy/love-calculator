import { motion } from "framer-motion";

// Heart outline in a 100 x 90 box
const HEART = "M50 88C20 65 2 48 2 28 2 12 14 2 27 2c11 0 19 6 23 15C54 8 62 2 73 2c13 0 25 10 25 26 0 20-18 37-48 60Z";

// SVG heart that fills from the bottom up (clip-path rect) with a centered label.
// value: 0-100 fill level | label: overrides the text | glitch / pulse: motion modes
export default function HeartMeter({ value = 0, label, glitch = false, pulse = false, onClick, size = 210 }) {
  const y = 90 - 0.9 * Math.min(100, value); // top edge of the filled area

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="heart"
      className="relative mx-auto block select-none"
      style={{ width: size, height: size * 0.9 }}
      animate={pulse ? { scale: [1, 1.12, 1] } : glitch ? { x: [0, -4, 5, -3, 0], skewX: [0, 6, -6, 0] } : {}}
      transition={pulse ? { duration: 0.9, repeat: Infinity } : glitch ? { duration: 0.25, repeat: Infinity } : {}}
    >
      <svg viewBox="0 0 100 90" className="h-full w-full drop-shadow-lg">
        <defs>
          <linearGradient id="hm-fill" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#F7A8C0" />
            <stop offset="1" stopColor="#FFD1DC" />
          </linearGradient>
          <clipPath id="hm-clip"><rect x="0" y={y} width="100" height="90" /></clipPath>
        </defs>
        <path d={HEART} fill="rgba(255,255,255,0.65)" stroke="#fff" strokeWidth="1.5" />
        <path d={HEART} fill="url(#hm-fill)" clipPath="url(#hm-clip)" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center pb-3 font-heading text-4xl font-extrabold text-navy">
        {label ?? `${Math.round(value)}%`}
      </span>
    </motion.button>
  );
}

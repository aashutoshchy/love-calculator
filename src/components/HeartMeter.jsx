import { motion } from "framer-motion";

// Heart colors: light = empty heart, dark = the part that fills up
const HEART_LIGHT = "#AF8EB1";
const HEART_DARK = "#774D78";

// Heart outline in a 100 x 90 box
const HEART =
  "M50 88C20 65 2 48 2 28 2 12 14 2 27 2c11 0 19 6 23 15C54 8 62 2 73 2c13 0 25 10 25 26 0 20-18 37-48 60Z";

// SVG heart that fills from the bottom up (clip-path rect) with a centered label.
// value: 0-100 fill level | label: overrides the text | glitch / pulse: motion modes
export default function HeartMeter({
  value = 0,
  label,
  glitch = false,
  pulse = false,
  onClick,
  size = 210,
}) {
  const y = 90 - 0.9 * Math.min(100, value); // top edge of the filled area

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="heart"
      className="relative mx-auto block select-none"
      style={{ width: size, height: size * 0.9 }}
      animate={
        pulse
          ? { scale: [1, 1.12, 1] }
          : glitch
            ? { x: [0, -4, 5, -3, 0], skewX: [0, 6, -6, 0] }
            : {}
      }
      transition={
        pulse
          ? { duration: 0.9, repeat: Infinity }
          : glitch
            ? { duration: 0.25, repeat: Infinity }
            : {}
      }
    >
      <svg viewBox="0 0 100 90" className="h-full w-full drop-shadow-lg">
        <defs>
          <clipPath id="hm-clip">
            <rect x="0" y={y} width="100" height="90" />
          </clipPath>
        </defs>
        <path
          d={HEART}
          className="c-heart-base"
          style={{ fill: HEART_LIGHT }}
        />
        <path
          d={HEART}
          className="c-heart-fill"
          style={{ fill: HEART_DARK }}
          clipPath="url(#hm-clip)"
        />
      </svg>
      <span
        className="absolute inset-0 flex items-center justify-center pb-3 font-heading text-4xl font-extrabold"
        style={{
          color: "#FEFAF3",
          textShadow: "0 1px 4px rgba(60,30,62,0.45)",
        }}
      >
        {label ?? `${Math.round(value)}%`}
      </span>
    </motion.button>
  );
}

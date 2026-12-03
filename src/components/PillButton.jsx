import { motion } from "framer-motion";

// Shared pill button: solid green, scales on hover/tap, wiggles when idle.
// min-h-[52px] keeps it comfortably above the 48px tap-target minimum.
export default function PillButton({ children, onClick, type = "button", className = "", disabled = false }) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      animate={{ rotate: [0, -1.5, 1.5, -1.5, 0] }}
      transition={{ rotate: { duration: 0.6, repeat: Infinity, repeatDelay: 2.4 } }}
      className={`min-h-[52px] rounded-full c-btn px-8 font-heading text-lg font-bold disabled:opacity-60 ${className}`}
    >
      {children}
    </motion.button>
  );
}

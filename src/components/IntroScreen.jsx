import { motion } from "framer-motion";
import PillButton from "./PillButton";
import { text } from "../config";

export default function IntroScreen({ onNext, onHeart }) {
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      {/* Gently bobbing heart (also the Easter egg target) */}
      <motion.button
        type="button"
        aria-label="heart"
        onClick={onHeart}
        className="select-none text-8xl"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        💗
      </motion.button>
      <h1 className="font-heading text-4xl font-extrabold leading-tight">{text.title}</h1>
      <p className="text-lg font-semibold text-navy/80">{text.subtitle}</p>
      <PillButton onClick={onNext}>{text.start}</PillButton>
    </div>
  );
}

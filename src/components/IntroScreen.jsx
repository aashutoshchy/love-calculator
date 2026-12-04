import { useState } from "react";
import { motion } from "framer-motion";
import PillButton from "./PillButton";
import { text } from "../config";
import { icons } from "../icons";

export default function IntroScreen({ onNext, onHeart }) {
  // If icons.introImage is set, show that picture instead of the emoji (falls back to the emoji if it fails to load)
  const [broken, setBroken] = useState(false);
  const showImage = icons.introImage && !broken;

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
        {showImage ? (
          <img
            src={icons.introImage}
            alt=""
            draggable={false}
            onError={() => setBroken(true)}
            className="h-36 w-36 object-contain"
          />
        ) : (
          icons.intro
        )}
      </motion.button>
      <h1 className="font-heading text-4xl font-extrabold leading-tight">
        {text.title}
      </h1>
      <p className="text-lg font-semibold c-ink-soft">{text.subtitle}</p>
      <PillButton onClick={onNext}>{text.start}</PillButton>
    </div>
  );
}

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import PillButton from "./PillButton";
import IconImage from "./IconImage";
import { YOUR_NAME, text } from "../config";
import { icons } from "../icons";

const ROW =
  "flex min-h-[56px] items-center gap-3 rounded-3xl px-4 transition-colors";

// Only these names can continue (keep them in lowercase)
const ALLOWED_NAMES = ["anuja", "anuja chy", "anuja chaudhary", "ha ha ha"];

// "  AnuJa   CHY  " -> "anuja chy"
const normalizeName = (name) => name.trim().toLowerCase().replace(/\s+/g, " ");

const random = (min, max) => Math.random() * (max - min) + min;

const STEP_MS = 1600; // time between two moves
const MOVE_SECONDS = 1.4; // keep this shorter than STEP_MS

// Two round images that drift apart, then come back together
function FloatingPair({ onError }) {
  const [pose, setPose] = useState({
    left: { x: 0, y: 0 },
    right: { x: 0, y: 0 },
    leftOnTop: false,
  });

  useEffect(() => {
    let apart = false;

    const timer = setInterval(() => {
      apart = !apart;
      // Re-pick the front image only when they start coming back from apart,
      // so the swap happens while they are not touching
      const swapNow = !apart;
      const nextLeftOnTop = Math.random() < 0.5;

      setPose((prev) => ({
        left: {
          x: apart ? random(-24, -16) : random(-6, 6),
          y: random(-8, 8),
        },
        right: {
          x: apart ? random(16, 24) : random(-6, 6),
          y: random(-8, 8),
        },
        leftOnTop: swapNow ? nextLeftOnTop : prev.leftOnTop,
      }));
    }, STEP_MS);

    return () => clearInterval(timer);
  }, []);

  const move = { duration: MOVE_SECONDS, ease: "easeInOut" };
  const circle = "absolute top-0 h-24 w-24 rounded-full object-cover";

  return (
    <span className="relative isolate block h-24 w-40">
      <motion.img
        src={icons.namesImage}
        alt=""
        onError={onError}
        className={`${circle} left-0`}
        style={{ zIndex: pose.leftOnTop ? 2 : 1 }}
        animate={pose.left}
        transition={move}
      />
      <motion.img
        src={icons.namesImage2}
        alt=""
        onError={onError}
        className={`${circle} left-16`}
        style={{ zIndex: pose.leftOnTop ? 1 : 2 }}
        animate={pose.right}
        transition={move}
      />
    </span>
  );
}

export default function NamesScreen({ herName, setHerName, onNext, onHeart }) {
  const [error, setError] = useState(""); // "" means no error
  const [imageFailed, setImageFailed] = useState(false);
  const controls = useAnimationControls();

  // Show the message and shake the input
  const showError = (message) => {
    setError(message);
    controls.start({
      x: [0, -10, 10, -8, 8, 0],
      transition: { duration: 0.4 },
    });
  };

  const submit = (e) => {
    e.preventDefault();
    const name = normalizeName(herName);

    if (!name) {
      showError(text.emptyError);
      return;
    }

    if (!ALLOWED_NAMES.includes(name)) {
      showError(text.wrongNameError);
      return;
    }

    setHerName(herName.trim()); // save without extra spaces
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
        {icons.namesImage && icons.namesImage2 && !imageFailed ? (
          <FloatingPair onError={() => setImageFailed(true)} />
        ) : (
          icons.names
        )}
      </motion.button>

      {/* Her name (editable). text-base = 16px, which stops iOS from zooming on focus. */}
      <label className="block">
        <span className="mb-1 ml-2 block font-heading text-lg font-bold">
          {text.yourNameLabel}
        </span>
        <motion.div animate={controls} className={`${ROW} c-field`}>
          <IconImage
            src={icons.yourNameFieldImage}
            fallback={icons.yourNameField}
          />
          <input
            value={herName}
            onChange={(e) => {
              setHerName(e.target.value);
              setError("");
            }}
            placeholder={text.namePlaceholder}
            maxLength={24}
            autoComplete="off"
            aria-invalid={Boolean(error)}
            className="w-full bg-transparent py-3 text-base font-semibold c-ink outline-none"
          />
        </motion.div>
        <AnimatePresence>
          {error && (
            <motion.p
              role="alert"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="ml-2 mt-4 font-accent text-sm font-bold text-rose-500"
              style={{ WebkitTextStroke: "0.3px currentColor" }} // thickens fonts that have no bold version
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </label>

      {/* My name (read-only, from config) */}
      <label className="block">
        <span className="mb-1 ml-2 block font-heading text-lg font-bold">
          {text.myNameLabel}
        </span>
        <div className={`${ROW} c-field-locked`}>
          <IconImage
            src={icons.myNameFieldImage}
            fallback={icons.myNameField}
          />
          <input
            readOnly
            value={YOUR_NAME}
            className="w-full bg-transparent py-3 text-base font-semibold c-ink outline-none"
          />
        </div>
        <span className="ml-2 mt-1 block font-accent text-sm c-ink-soft">
          {text.lockNote}
        </span>
      </label>

      <PillButton type="submit" className="mx-auto">
        {text.calculate}
      </PillButton>
    </form>
  );
}

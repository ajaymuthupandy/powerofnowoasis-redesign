"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

type Phase = "idle" | "in" | "out" | "done";

const labels: Record<Phase, string> = {
  idle: "Tap for a mindful breath",
  in: "Breathe in",
  out: "Breathe out",
  done: "Beautiful. Be mindful.",
};
const BREATHS = 3;

/** The logo turtle as a guided-breathing button: three slow breaths, then back to the water rings. */
export default function BreathTile() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (phase === "idle") return;
    const t = setTimeout(
      () => {
        if (phase === "in") setPhase("out");
        else if (phase === "out" && count < BREATHS - 1) {
          setCount((c) => c + 1);
          setPhase("in");
        } else if (phase === "out") setPhase("done");
        else {
          setPhase("idle");
          setCount(0);
        }
      },
      phase === "done" ? 2400 : 4000,
    );
    return () => clearTimeout(t);
  }, [phase, count]);

  const toggle = () => {
    setCount(0);
    setPhase(phase === "idle" ? "in" : "idle");
  };

  return (
    <button
      type="button"
      className={`turtle-tile is-${phase}`}
      onClick={toggle}
      aria-label={phase === "idle" ? "Start a guided breath" : "Stop the guided breath"}
    >
      <span className="ripple" aria-hidden="true" />
      <span className="ripple" aria-hidden="true" />
      <span className="ripple" aria-hidden="true" />
      <motion.span
        className="breath-ring"
        aria-hidden="true"
        initial={false}
        animate={{ scale: phase === "in" ? 1.3 : 0.8, opacity: phase === "idle" || phase === "done" ? 0 : 1 }}
        transition={{ duration: phase === "idle" ? 0.5 : 4, ease: "easeInOut" }}
      />
      <motion.span
        className="turtle"
        initial={false}
        animate={{ scale: phase === "in" ? 1.16 : 1, rotate: phase === "done" ? [0, -6, 5, 0] : 0 }}
        transition={{ duration: phase === "in" || phase === "out" ? 4 : 0.8, ease: "easeInOut" }}
      >
        <Image src="/brand/turtle-white.png" alt="" width={600} height={544} />
      </motion.span>
      <span className="breath-label" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={phase === "idle" ? "idle" : `${phase}-${count}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            style={{ display: "inline-block" }}
          >
            {labels[phase]}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}

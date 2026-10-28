"use client";

import { animate, motion, MotionConfig, useReducedMotion } from "motion/react";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";

const ease = [0.22, 0.7, 0.2, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fades and lifts once as it enters; the final layout is reserved from the start. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Rolls a formatted number ("1,200,000") from its previous value to the new one. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  const [first] = useState(value); // React renders the first value only; the effect owns the text after that
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const from = Number(prev.current.replace(/,/g, ""));
    const to = Number(value.replace(/,/g, ""));
    prev.current = value;
    if (!el || reduce || from === to) {
      if (el) el.textContent = value;
      return;
    }
    const controls = animate(from, to, {
      duration: 0.7,
      ease,
      onUpdate: (v) => (el.textContent = (Math.round(v / 1000) * 1000).toLocaleString("en-US")),
      onComplete: () => (el.textContent = value),
    });
    return () => controls.stop();
  }, [value, reduce]);

  return <span ref={ref}>{first}</span>;
}

/**
 * Words rise inside their own line box, so nothing moves outside the heading.
 * Once they have arrived, hovering a word makes its letters ripple like the sketched logo lettering.
 */
export function KineticHeading({
  text,
  as = "h2",
  className,
  delay = 0,
  onView = true,
}: {
  text: string;
  as?: "h1" | "h2";
  className?: string;
  delay?: number;
  onView?: boolean;
}) {
  const reduce = useReducedMotion();
  const [arrived, setArrived] = useState(false);
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  const words = text.split(" ");
  const trigger = onView
    ? { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.4 } }
    : { initial: "hidden", animate: "show" };

  return (
    <Tag
      className={`${className ?? ""} kinetic${arrived ? " has-arrived" : ""}`}
      aria-label={text}
      {...trigger}
      variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
      onAnimationComplete={(def) => def === "show" && setArrived(true)}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden="true" className="kw">
            <motion.span
              style={{ display: "inline-block" }}
              variants={{
                hidden: reduce ? { y: 0 } : { y: "110%" },
                show: { y: 0, transition: { duration: 0.6, ease } },
              }}
            >
              {[...w].map((ch, n) => (
                <span key={n} className="ch" style={{ ["--i" as string]: n }}>
                  {ch}
                </span>
              ))}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { enquire } from "./EnquireLink";
import { Arrow } from "./Icons";

const offers = [
  "Ayurvedic treatments",
  "Balinese & medical spa",
  "Private yoga & meditation",
  "Mental health counselling",
  "Chinese medicine & local healers",
  "Surf, SUP & watersports add-ons",
];

const plans = [
  { length: "3 nights", price: "US$680" },
  { length: "6 nights", price: "US$1,150" },
];

const Tick = () => (
  <svg width="22" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35 }} />
  </svg>
);

/** Pick add-ons and a length; "Plan my retreat" carries the choice into the contact form. */
export default function RetreatPlanner() {
  const [picked, setPicked] = useState<string[]>([]);
  const [plan, setPlan] = useState<string | null>(null);

  const toggle = (o: string) => setPicked((p) => (p.includes(o) ? p.filter((x) => x !== o) : [...p, o]));

  const send = () => {
    const parts = [
      `Hi! I'd like to plan a health retreat${plan ? ` for ${plan}` : ""}.`,
      picked.length ? `I'm interested in: ${picked.join(", ")}.` : "",
    ];
    enquire({ subject: "Retreat", message: parts.filter(Boolean).join("\n") });
  };

  return (
    <>
      <ul className="offer-list">
        {offers.map((o) => {
          const on = picked.includes(o);
          return (
            <li key={o}>
              <button type="button" className={`offer${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => toggle(o)}>
                <span className="offer-icon">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={on ? "tick" : "turtle"}
                      initial={{ scale: 0.4, rotate: -30, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      exit={{ scale: 0.4, rotate: 30, opacity: 0 }}
                      transition={{ type: "spring", bounce: 0.45, duration: 0.4 }}
                      style={{ display: "grid" }}
                    >
                      {on ? <Tick /> : <Image src="/brand/turtle-white.png" alt="" width={22} height={20} />}
                    </motion.span>
                  </AnimatePresence>
                </span>
                {o}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="plans">
        {plans.map((p) => (
          <button
            key={p.length}
            type="button"
            className={`plan${plan === p.length ? " is-on" : ""}`}
            aria-pressed={plan === p.length}
            onClick={() => setPlan(plan === p.length ? null : p.length)}
          >
            <span>{p.length} from</span>
            <b>{p.price}</b>
          </button>
        ))}
        <a href="#contact" className="btn btn-light" onClick={send}>
          Plan my retreat
          <AnimatePresence initial={false}>
            {picked.length + (plan ? 1 : 0) > 0 && (
              <motion.span
                key={picked.length + (plan ? 1 : 0)}
                className="count"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", bounce: 0.5, duration: 0.4 }}
              >
                {picked.length + (plan ? 1 : 0)}
              </motion.span>
            )}
          </AnimatePresence>
          <Arrow size={18} />
        </a>
      </div>
    </>
  );
}

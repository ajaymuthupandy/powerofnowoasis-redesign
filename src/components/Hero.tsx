"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { KineticHeading } from "./Motion";
import { Arrow } from "./Icons";

const programs = [
  { href: "#classes", label: "Yoga classes by the beach", img: "/images/shala-class.webp", pos: "50% 35%", alt: "Students balancing in a class in the bamboo shala" },
  { href: "#training", label: "200-hour training in Bali", img: "/images/ytt-graduation.webp", pos: "50% 45%", alt: "Teacher training graduates in the bamboo shala" },
  { href: "#retreats", label: "Customized health retreats", img: "/images/flower-bath.webp", pos: "38% 50%", alt: "Guest relaxing in a flower bath on a retreat" },
];

const ease = [0.22, 0.7, 0.2, 1] as const;
const tagline = ["Relax.", "Breathe.", "Be Mindful.", "Give."];

export default function Hero() {
  const reduce = useReducedMotion();
  // Hovering a program tile previews that program in the big photo; the photos load on first hover.
  const [preview, setPreview] = useState<number | null>(null);
  const [armed, setArmed] = useState(false);

  return (
    <section id="home" className="frame frame-hero hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <KineticHeading as="h1" className="h1" text="Bali Yoga School & Wellness Retreat Centre" onView={false} delay={0.15} />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.6 }}
            style={{ display: "grid", gap: "inherit" }}
          >
            <p className="hero-tag" aria-label={tagline.join(" ")}>
              {tagline.map((t, i) => (
                <motion.span
                  key={t}
                  aria-hidden="true"
                  style={{ display: "inline-block", marginRight: "0.3em" }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease, delay: 0.75 + i * 0.16 }}
                >
                  {t}
                </motion.span>
              ))}
            </p>
            <p className="lead" style={{ maxWidth: 560 }}>
              A Yoga Alliance registered school (RYS 200) with a turtle-shaped bamboo shala on the beach in Sanur, since 2010.
            </p>
            <div className="hero-ctas">
              <a href="#training" className="btn btn-solid">
                Explore programs <Arrow size={18} />
              </a>
              <a href="#classes" className="btn btn-ghost">
                Class prices
              </a>
            </div>
          </motion.div>
          <motion.ul
            className="hero-programs"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.85 } } }}
            onPointerEnter={() => setArmed(true)}
            onFocus={() => setArmed(true)}
          >
            {programs.map((p, n) => (
              <motion.li
                key={p.href}
                variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
              >
                <a
                  href={p.href}
                  className={`hero-program${preview === n ? " is-previewing" : ""}`}
                  onPointerEnter={() => setPreview(n)}
                  onPointerLeave={() => setPreview(null)}
                  onFocus={() => setPreview(n)}
                  onBlur={() => setPreview(null)}
                >
                  <span className="thumb shape-badge">
                    <Image src={p.img} alt="" fill sizes="120px" style={{ objectFit: "cover" }} />
                  </span>
                  <span>{p.label}</span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* The photo unrolls down from the header, like the hanging turtle badge, then drifts slowly. */}
        <motion.div
          className="hero-photo shape-badge"
          initial={reduce ? false : { clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.2, ease, delay: 0.1 }}
        >
          <motion.div
            style={{ position: "absolute", inset: 0 }}
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, ease }}
          >
            <Image
              src="/images/hero-shala.webp"
              alt="Yoga teacher in dancer pose in front of the bamboo shala at Power of Now Oasis, Sanur"
              fill
              priority
              quality={85}
              sizes="(min-width: 1024px) 100vw, 160vw"
              className="hero-drift"
            />
          </motion.div>
          {armed &&
            programs.map((p, n) => (
              <motion.div
                key={p.img}
                className="hero-preview"
                aria-hidden={preview !== n}
                initial={false}
                animate={{ opacity: preview === n ? 1 : 0, scale: preview === n ? 1 : 1.06 }}
                transition={{ duration: 0.6, ease }}
              >
                <Image src={p.img} alt={p.alt} fill sizes="(min-width: 1024px) 100vw, 160vw" style={{ objectPosition: p.pos }} />
              </motion.div>
            ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import { reviews, socials, videos } from "@/lib/content";
import { ChevronLeft, ChevronRight, Play, socialIcon } from "./Icons";
import { KineticHeading, Reveal } from "./Motion";
import VideoButton from "./VideoButton";

export default function Reviews() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (d: number) => setI((v) => (v + d + reviews.length) % reviews.length);


  return (
    <section id="reviews" className="frame bg-white">
      <div className="reviews-grid">
        <Reveal className="photo">
          <VideoButton id={videos.community.id} title={videos.community.title} className="video-card">
            <Image
              src="/images/group-class.webp"
              alt="Group class practising together in the bamboo shala"
              fill
              sizes="(min-width: 1024px) 80vw, 100vw"
              style={{ objectFit: "cover", objectPosition: "50% 60%" }}
            />
            <span className="play">
              <Play size={30} />
            </span>
            <span className="caption">See what it feels like to practise with us</span>
          </VideoButton>
        </Reveal>

        <div className="reviews-copy" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <KineticHeading className="h2" text="Beachfront yoga, community & connection" />
          <Reveal delay={0.1} className="review-card">
            <motion.span
              key={i}
              style={{ display: "block", width: 64, transformOrigin: "0% 100%" }}
              initial={{ scale: 0.7, rotate: -8 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", bounce: 0.5, duration: 0.6 }}
            >
              <Image src="/brand/quote-marks.png" alt="" width={1080} height={383} style={{ width: 64, height: "auto" }} />
            </motion.span>
            {/* Every review sits in the same cell, so the card keeps the height of the longest one. */}
            <motion.div
              className="review-stage"
              aria-live="polite"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.35}
              onDragStart={() => setPaused(true)}
              onDragEnd={(_, info) => {
                setPaused(false);
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
            >
              {reviews.map((r, n) => (
                <motion.figure
                  key={r.name}
                  aria-hidden={n !== i}
                  style={{ margin: 0 }}
                  initial={false}
                  animate={
                    n === i
                      ? { opacity: 1, x: 0, visibility: "visible" }
                      : { opacity: 0, x: -20, transitionEnd: { visibility: "hidden" } }
                  }
                  transition={{ duration: 0.4, ease: [0.22, 0.7, 0.2, 1] }}
                >
                  <blockquote className="review-text" style={{ margin: 0 }}>
                    {r.text}
                  </blockquote>
                  <figcaption className="review-name">{r.name}</figcaption>
                </motion.figure>
              ))}
            </motion.div>
            <div className="review-controls">
              <div className="dots">
                {reviews.map((r, n) => (
                  <button key={r.name} className="dot" aria-label={`Show review by ${r.name}`} aria-current={n === i} onClick={() => setI(n)}>
                    {/* The active dot fills like a timer; when it is full the next review shows. */}
                    {n === i && (
                      <span
                        key={i}
                        className="dot-fill"
                        style={{ animationPlayState: paused ? "paused" : "running" }}
                        onAnimationEnd={() => go(1)}
                      />
                    )}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="round-btn" aria-label="Previous review" onClick={() => go(-1)}>
                  <ChevronLeft size={20} />
                </button>
                <button className="round-btn" aria-label="Next review" onClick={() => go(1)}>
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.16} className="socials">
            {socials.map((s) => {
              const Icon = socialIcon[s.name];
              return (
                <a key={s.name} href={s.href} target="_blank" rel="noopener" className="social" aria-label={s.name}>
                  <Icon size={20} />
                </a>
              );
            })}
            <span className="form-note" style={{ marginLeft: 6 }}>
              Follow life at the shala
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

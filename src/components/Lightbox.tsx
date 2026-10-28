"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Close } from "./Icons";

type Shot = { src: string; alt: string };

const PHOTOS = ".photo img, .hero-photo img.hero-drift";

// next/image serves /_next/image?url=/images/x.webp; the viewer shows the original file.
const original = (img: HTMLImageElement) => {
  const u = new URL(img.currentSrc || img.src, location.href);
  return u.searchParams.get("url") ?? u.pathname;
};

/** Click any photo on the page to view it large; swipe, arrow keys or buttons move through them all. */
export default function Lightbox() {
  const [shots, setShots] = useState<Shot[]>([]);
  const [idx, setIdx] = useState<number | null>(null);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button")) return;
      const frame = t.closest(".photo, .hero-photo");
      const img = frame?.querySelector<HTMLImageElement>(frame.classList.contains("hero-photo") ? "img.hero-drift" : "img");
      if (!img) return;
      const all = [...document.querySelectorAll<HTMLImageElement>(PHOTOS)].filter((i) => !i.closest(".video-card"));
      setShots(all.map((i) => ({ src: original(i), alt: i.alt })));
      setDir(1);
      setIdx(Math.max(0, all.indexOf(img)));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIdx((i) => (i === null ? i : (i + d + shots.length) % shots.length));
    },
    [shots.length],
  );

  useEffect(() => {
    if (idx === null) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [idx, go]);

  const shot = idx === null ? null : shots[idx];

  return (
    <AnimatePresence>
      {shot && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIdx(null)}
        >
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            <motion.div
              key={shot.src}
              className="lightbox-photo"
              custom={dir}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 80, scale: 0.96 }),
                show: { opacity: 1, x: 0, scale: 1 },
                leave: (d: number) => ({ opacity: 0, x: d * -80, scale: 0.96 }),
              }}
              initial="enter"
              animate="show"
              exit="leave"
              transition={{ duration: 0.4, ease: [0.22, 0.7, 0.2, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) go(1);
                else if (info.offset.x > 70) go(-1);
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={shot.src} alt={shot.alt} fill sizes="92vw" quality={85} style={{ objectFit: "contain" }} draggable={false} />
            </motion.div>
          </AnimatePresence>
          <button type="button" className="round-btn lb-btn lb-close" aria-label="Close photo" onClick={() => setIdx(null)}>
            <Close size={20} />
          </button>
          <button type="button" className="round-btn lb-btn lb-prev" aria-label="Previous photo" onClick={(e) => (e.stopPropagation(), go(-1))}>
            <ChevronLeft size={22} />
          </button>
          <button type="button" className="round-btn lb-btn lb-next" aria-label="Next photo" onClick={(e) => (e.stopPropagation(), go(1))}>
            <ChevronRight size={22} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

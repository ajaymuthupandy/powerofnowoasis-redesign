"use client";

import Image from "next/image";
import { useEffect, useState, type MouseEvent } from "react";
import { navLinks } from "@/lib/content";
import { Close, Menu } from "./Icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("main > section[id]")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the panel first, then scroll once the page can move again.
  const goTo = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    document.documentElement.style.removeProperty("overflow");
    requestAnimationFrame(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
    });
  };

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="header-inner">
          <a href="#home" className="brand" aria-label="Power of Now Oasis, back to top">
            <span className="brand-badge">
              <Image src="/brand/turtle-badge.png" alt="" fill sizes="124px" priority />
            </span>
            <Image
              className="brand-word"
              src="/brand/wordmark-deep.png"
              alt="Power of Now Oasis"
              width={1400}
              height={113}
              priority
            />
          </a>

          <nav className="nav" aria-label="Main">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className={`nav-link${active === l.href ? " is-active" : ""}`}>
                <span className="roll">
                  <span data-label={l.label}>{l.label}</span>
                </span>
              </a>
            ))}
            <a href="#contact" className="btn btn-solid">
              Contact us
            </a>
          </nav>

          <button className="menu-toggle" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </header>

      <div className={`mobile-menu${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <div className="mobile-menu-top">
          <Image src="/brand/wordmark-white.png" alt="Power of Now Oasis" width={1400} height={113} style={{ width: 200, height: "auto" }} />
          <button className="menu-toggle" style={{ display: "inline-flex" }} aria-label="Close menu" onClick={() => setOpen(false)}>
            <Close size={24} />
          </button>
        </div>
        <nav aria-label="Mobile">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => goTo(e, l.href)}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn-light" onClick={(e) => goTo(e, "#contact")}>
          Contact us
        </a>
      </div>
    </>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { contact, navLinks, socials } from "@/lib/content";
import { Clock, Mail, Phone, Pin, socialIcon } from "./Icons";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  // Keep --footer-h equal to the real footer height so the last section + footer fill one screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${Math.ceil(el.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer ref={ref} className="site-footer">
      <div className="footer-inner">
        <a href="#home" aria-label="Power of Now Oasis, back to top">
          <Image className="footer-logo" src="/brand/logo-white.png" alt="Power of Now Oasis" width={448} height={450} />
        </a>
        <div className="footer-col">
          <a className="row" href={contact.mapHref} target="_blank" rel="noopener">
            <Pin size={18} />
            <span>{contact.address}</span>
          </a>
          <div className="row">
            <Clock size={18} />
            <span>{contact.hours}</span>
          </div>
        </div>
        <div className="footer-col">
          <a className="row" href={`mailto:${contact.email}`}>
            <Mail size={18} />
            <span>{contact.email}</span>
          </a>
          <a className="row" href={contact.phoneHref}>
            <Phone size={18} />
            <span>{contact.phone}</span>
          </a>
        </div>
        <nav className="footer-links" aria-label="Footer">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#contact">Contact</a>
        </nav>
        <div className="footer-social">
          {socials.map((s) => {
            const Icon = socialIcon[s.name];
            return (
              <a key={s.name} href={s.href} target="_blank" rel="noopener" aria-label={s.name}>
                <Icon size={20} />
              </a>
            );
          })}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Power of Now Oasis</span>
        <span>
          Sister stays:{" "}
          <a href="https://kolonialhouse.com/" target="_blank" rel="noopener">
            Kolonial House
          </a>{" "}
          &amp;{" "}
          <a href="https://satyaboat.com/" target="_blank" rel="noopener">
            Satya, our boat
          </a>
        </span>
      </div>
    </footer>
  );
}

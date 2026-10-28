"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { contact } from "@/lib/content";
import { ENQUIRE_EVENT, type Enquiry } from "./EnquireLink";
import { Arrow, Clock, Mail, Phone, Pin } from "./Icons";
import { KineticHeading, Reveal } from "./Motion";

const Plane = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" />
  </svg>
);

const subjects = ["Yoga Teacher Training", "Yoga Classes", "Retreat", "Studio Rental", "Other"];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [prefilled, setPrefilled] = useState(0);
  const form = useRef<HTMLFormElement>(null);

  // Buttons elsewhere on the page (training dates, retreat planner, private sessions) pre-fill the form.
  useEffect(() => {
    const onEnquire = (e: Event) => {
      const { subject, message } = (e as CustomEvent<Enquiry>).detail;
      const f = form.current;
      if (!f) return;
      (f.elements.namedItem("subject") as HTMLSelectElement).value = subject;
      (f.elements.namedItem("message") as HTMLTextAreaElement).value = message;
      setPrefilled((n) => n + 1);
    };
    window.addEventListener(ENQUIRE_EVENT, onEnquire);
    return () => window.removeEventListener(ENQUIRE_EVENT, onEnquire);
  }, []);

  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => setSent(false), 4000);
    return () => clearTimeout(t);
  }, [sent]);

  // No server here: hand the message to the visitor's own mail app, addressed to the studio.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = `${f.get("first") ?? ""} ${f.get("last") ?? ""}`.trim();
    const body = `${f.get("message") ?? ""}\n\n${name}\n${f.get("email") ?? ""}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(String(f.get("subject")))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="frame bg-mist">
      <div className="contact-grid">
        <div className="contact-copy">
          <KineticHeading className="h2" text="Let us take care of you" />
          <Reveal delay={0.08}>
            <p className="lead">We answer every email in person within one working day.</p>
          </Reveal>
          <Reveal delay={0.14} className="contact-list">
            <a href={`mailto:${contact.email}`}>
              <Mail size={22} /> {contact.email}
            </a>
            <a href={contact.phoneHref}>
              <Phone size={22} /> {contact.phone}
            </a>
            <div>
              <Clock size={22} /> {contact.hours}
            </div>
          </Reveal>
          <Reveal delay={0.18} className="map-card">
            <iframe
              title="Map: Power of Now Oasis, Jl. Retro Beach, Sanur"
              src="https://www.google.com/maps?q=Power+of+Now+Oasis,+Jl.+Retro+Beach,+Sanur,+Bali&z=16&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href={contact.mapHref} target="_blank" rel="noopener" className="map-pin">
              <Pin size={18} /> Jl. Retro Beach, Sanur
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="form-card-wrap">
          <form ref={form} className={`form-card${prefilled ? " is-prefilled" : ""}`} data-flash={prefilled % 2} onSubmit={onSubmit}>
            <div className="form-row">
              <label>
                <span className="sr-only">First name</span>
                <input className="field" name="first" placeholder="First name" autoComplete="given-name" />
              </label>
              <label>
                <span className="sr-only">Last name</span>
                <input className="field" name="last" placeholder="Last name" autoComplete="family-name" />
              </label>
            </div>
            <div className="form-row">
              <label>
                <span className="sr-only">Email address</span>
                <input className="field" name="email" type="email" required placeholder="Email address*" autoComplete="email" />
              </label>
              <label>
                <span className="sr-only">Subject</span>
                <select className="field" name="subject" defaultValue={subjects[0]}>
                  {subjects.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="grow">
              <span className="sr-only">Message</span>
              <textarea className="field" name="message" required placeholder="Tell us how we can help*" />
            </label>
            <div className="form-foot">
              <span className="form-note">{sent ? "Your mail app should open now. Thank you!" : "Questions, worries or special requests are welcome."}</span>
              <button type="submit" className={`btn btn-solid send${sent ? " is-sent" : ""}`}>
                <AnimatePresence mode="wait" initial={false}>
                  {sent ? (
                    <motion.span key="sent" className="send-inner" initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }}>
                      On its way
                      <motion.span initial={{ x: -6, y: 6 }} animate={{ x: [0, 26], y: [0, -14], opacity: [1, 0] }} transition={{ duration: 0.9, delay: 0.15 }} style={{ display: "inline-flex" }}>
                        <Plane />
                      </motion.span>
                    </motion.span>
                  ) : (
                    <motion.span key="idle" className="send-inner" initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }}>
                      Send message <Arrow size={18} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

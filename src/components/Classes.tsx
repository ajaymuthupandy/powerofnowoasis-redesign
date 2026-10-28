"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import { contact, prices } from "@/lib/content";
import { Arrow, Clock, User, Walk, Wallet } from "./Icons";
import EnquireLink from "./EnquireLink";
import { CountUp, KineticHeading, Reveal } from "./Motion";
import OpenStatus from "./OpenStatus";

const info = [
  { Icon: Clock, text: contact.hours },
  { Icon: Walk, text: "No reservations: arrive 20–30 min early" },
  { Icon: Wallet, text: "Card, QRIS or cash" },
];

export default function Classes() {
  const [tab, setTab] = useState(0);
  const current = prices[tab];

  return (
    <section id="classes" className="frame bg-white">
      <div className="classes-grid">
        <Reveal className="photo shape-badge">
          <Image
            src="/images/morning-practice.webp"
            alt="Morning yoga class in warrior pose in the bamboo shala"
            fill
            sizes="(min-width: 1024px) 30vw, 100vw"
            style={{ objectPosition: "50% 40%" }}
          />
        </Reveal>

        <div className="classes-copy">
          <KineticHeading className="h2" text="Daily yoga classes by the beach" />
          <Reveal delay={0.1}>
            <p className="lead">4 or more classes every day for all levels, with experienced Western and local teachers.</p>
          </Reveal>
          <Reveal delay={0.14} className="chips">
            {["Hatha", "Yin", "Vinyasa", "Iyengar"].map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </Reveal>
          <Reveal delay={0.18}>
            <ul className="info-list">
              {info.map(({ Icon, text }, n) => (
                <li key={text}>
                  <Icon size={22} />
                  {text}
                  {n === 0 && <OpenStatus />}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="photo classes-photo">
            <Image
              src="/images/shala-class.webp"
              alt="Students balancing in a bright class in the bamboo shala"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              style={{ objectPosition: "50% 35%" }}
            />
          </Reveal>
        </div>

        <Reveal className="price-card" delay={0.12}>
          <h3 className="h3">Class prices in IDR</h3>
          <div className="price-tabs" role="tablist" aria-label="Price group">
            {prices.map((p, i) => (
              <button
                key={p.key}
                role="tab"
                aria-selected={tab === i}
                aria-controls="price-panel"
                className="price-tab"
                onClick={() => setTab(i)}
              >
                {tab === i && <motion.span layoutId="price-pill" className="pill" transition={{ type: "spring", bounce: 0.18, duration: 0.5 }} />}
                <span>{p.label}</span>
              </button>
            ))}
          </div>
          <div id="price-panel" role="tabpanel" className="price-rows">
            <div>
              {current.rows.map(([label, price]) => (
                <div key={label} className="price-row">
                  <span>{label}</span>
                  <b>
                    <CountUp value={price} />
                  </b>
                </div>
              ))}
            </div>
          </div>
          <p className="form-note">KITAS / KITAP and KTP prices with a valid ID.</p>
          <EnquireLink subject="Yoga Classes" message="Hi! I'd like to book a private yoga session." className="private">
            <User size={26} />
            <span>
              <b>Private sessions</b>
              For individuals or groups
            </span>
            <Arrow size={20} />
          </EnquireLink>
        </Reveal>
      </div>
    </section>
  );
}

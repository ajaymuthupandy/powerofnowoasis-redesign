"use client";

import { useSyncExternalStore } from "react";

// The shala opens 7:30 am – 6:30 pm every day, Bali time (UTC+8).
const OPEN = 7 * 60 + 30;
const CLOSE = 18 * 60 + 30;

const status = () => {
  const bali = new Date(Date.now() + 8 * 3600_000);
  const m = bali.getUTCHours() * 60 + bali.getUTCMinutes();
  return m >= OPEN && m < CLOSE ? "open" : "closed";
};

const subscribe = (cb: () => void) => {
  const t = setInterval(cb, 30_000);
  return () => clearInterval(t);
};

/** A live pill showing whether the shala is open right now in Bali. */
export default function OpenStatus() {
  const s = useSyncExternalStore(subscribe, status, () => null);
  if (!s) return null;
  return (
    <span className={`live is-${s}`}>
      <i aria-hidden="true" />
      {s === "open" ? "Open now" : "Closed now"}
    </span>
  );
}

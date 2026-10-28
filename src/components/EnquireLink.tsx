"use client";

import type { ReactNode } from "react";

export const ENQUIRE_EVENT = "pono:enquire";
export type Enquiry = { subject: string; message: string };

/** Tells the contact form what the visitor was looking at, so it arrives pre-filled. */
export function enquire(detail: Enquiry) {
  window.dispatchEvent(new CustomEvent<Enquiry>(ENQUIRE_EVENT, { detail }));
}

export default function EnquireLink({
  subject,
  message,
  className,
  children,
}: Enquiry & { className?: string; children: ReactNode }) {
  return (
    <a href="#contact" className={className} onClick={() => enquire({ subject, message })}>
      {children}
    </a>
  );
}

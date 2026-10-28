import type { Metadata, Viewport } from "next";
import { Fuzzy_Bubbles } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Closest match to the hand-sketched lettering in the Power of Now Oasis logo.
const logoFont = Fuzzy_Bubbles({
  variable: "--font-logo",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

// Garet: the typeface the original site ships for its menus and headings.
const garet = localFont({
  variable: "--font-garet",
  display: "swap",
  src: [
    { path: "../fonts/Spacetype-Garet-Book.ttf", weight: "400", style: "normal" },
    { path: "../fonts/garet-medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/garet-bold.ttf", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Bali Yoga School & Retreat Centre Sanur | Power of Now Oasis",
  description:
    "Yoga Alliance registered school (RYS 200) with a turtle-shaped bamboo shala on the beach in Sanur, Bali. Daily yoga classes, 200-hour teacher training and customized health retreats since 2010.",
};

export const viewport: Viewport = {
  themeColor: "#004347",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${logoFont.variable} ${garet.variable}`}>
      <body>{children}</body>
    </html>
  );
}

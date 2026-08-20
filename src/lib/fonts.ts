import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";

/**
 * With no colour anywhere, type carries the whole design. A high-contrast
 * editorial serif against mono is uncommon in developer portfolios, which is
 * most of the point.
 *
 * Swapping the display face is a one-line change here.
 */

export const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const fontVariables = `${display.variable} ${body.variable} ${mono.variable}`;

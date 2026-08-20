import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../index.css";
import { Providers } from "./providers";
import { fontVariables } from "@/lib/fonts";

const description =
  "Sahil Regonda — CS and Math at the University of Toronto. Grounded RAG, ML product engineering, and full-stack systems built to work in production.";

export const metadata: Metadata = {
  title: {
    default: "Sahil Regonda — Software & AI Engineer",
    template: "%s · Sahil Regonda",
  },
  description,
  keywords: [
    "Sahil Regonda",
    "software engineer",
    "AI engineer",
    "machine learning",
    "RAG",
    "LangGraph",
    "University of Toronto",
  ],
  authors: [{ name: "Sahil Regonda" }],
  openGraph: {
    title: "Sahil Regonda — Software & AI Engineer",
    description,
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahil Regonda — Software & AI Engineer",
    description,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

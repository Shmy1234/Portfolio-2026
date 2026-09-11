import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../index.css";
import "../styles/atelier-foundation.css";
import { profile } from "@/data/portfolio";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: `${profile.name} — Engineer’s Atelier`,
  description: profile.tagline,
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-effects="reduced">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

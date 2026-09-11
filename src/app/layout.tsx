import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../index.css";
import "../styles/atelier-foundation.css";
import "../styles/atelier-v2.css";
import "../styles/atelier-responsive.css";
import { profile } from "@/data/portfolio";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: `${profile.name} — Engineer’s Atelier`,
  description: profile.tagline,
  metadataBase: new URL(profile.website),
  alternates: {canonical: "/"},
  openGraph: {title: `${profile.name} — Software & AI Engineering`, description: profile.tagline, type: "website"},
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

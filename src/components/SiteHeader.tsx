"use client";

import { profile } from "@/data/portfolio";

const LINKS = [
  { href: "#ask", label: "Ask" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "Toolkit" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/70 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-6">
        <a
          href="#top"
          className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-foreground"
        >
          {profile.name}
        </a>

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex gap-7">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="link-underline font-mono text-[0.7rem] uppercase tracking-[0.16em] text-dim hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

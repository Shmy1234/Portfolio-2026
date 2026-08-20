"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { profile } from "@/data/portfolio";
import { field, setProvenOnly, subscribe } from "@/lib/field-state";

const LINKS = [
  { href: "#ask", label: "Ask" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "Toolkit" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [proven, setProven] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    setMounted(true);
    const sync = () => {
      setProven(field.provenOnly);
      setLive(field.live);
    };
    sync();
    return subscribe(sync);
  }, []);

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

        <div className="flex items-center gap-5">
          {/*
            The one control that changes what the page asserts rather than how
            it looks. With it on, only measured claims render — and in the
            field behind, most of the sky goes dark.
          */}
          {live && (
            <button
              type="button"
              onClick={() => setProvenOnly(!proven)}
              aria-pressed={proven}
              className={`font-mono text-[0.68rem] uppercase tracking-[0.14em] transition-colors ${
                proven ? "text-foreground" : "text-dimmer hover:text-dim"
              }`}
              title="Dim every claim that isn't independently verifiable"
            >
              {proven ? "◼ proven only" : "◻ proven only"}
            </button>
          )}

          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
              aria-label={`Switch to ${resolvedTheme === "light" ? "dark" : "light"} theme`}
              className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-dimmer hover:text-foreground"
            >
              {resolvedTheme === "light" ? "dark" : "light"}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

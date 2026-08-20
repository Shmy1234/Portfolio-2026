"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { profile } from "@/data/portfolio";

const NAV = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 transition-colors duration-500 ${
        scrolled ? "border-b border-border bg-background/85 backdrop-blur-md" : ""
      }`}
    >
      <div className="container flex h-20 items-center justify-between gap-6">
        <a
          href="#top"
          className="hidden font-display text-xl text-foreground sm:block"
        >
          {profile.name}
        </a>

        <nav className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end sm:gap-8">
          <ul className="flex items-center gap-4 sm:gap-8">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="link-underline font-mono text-[0.65rem] uppercase tracking-[0.14em] text-dim hover:text-foreground sm:text-xs sm:tracking-[0.16em]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-dim hover:text-foreground sm:text-xs sm:tracking-[0.16em]"
            aria-label="Toggle light and dark"
          >
            {/* Rendered only after mount: the server cannot know the theme,
                and guessing produces a hydration mismatch. */}
            {mounted ? (resolvedTheme === "dark" ? "Light" : "Dark") : " "}
          </button>
        </nav>
      </div>
    </header>
  );
}

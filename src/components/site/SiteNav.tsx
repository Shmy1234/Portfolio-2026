"use client";

import { useRef, useState } from "react";

const navLinks = [
  { name: "Work", href: "#work" },
  { name: "Experience", href: "#experience" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav
        aria-label="Main"
        className="grid h-[var(--nav-height)] grid-cols-[1fr_auto] items-center px-5 sm:px-8 lg:px-[clamp(2rem,4vw,3.5rem)]"
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !open) return;
          setOpen(false);
          toggle.current?.focus();
        }}
      >
        <a href="#top" className="flex min-h-11 items-center gap-3 justify-self-start text-foreground hover:text-accent">
          <span className="font-heading text-[19px] font-medium">Sahil Regonda</span>
        </a>

        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 grid min-h-11 place-items-center px-2 font-mono text-[13px] uppercase tracking-[0.08em] text-foreground md:hidden"
          aria-expanded={open}
          aria-controls="site-nav-links"
        >
          {open ? "Close" : "Menu"}
        </button>

        <ul
          id="site-nav-links"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-[var(--nav-height)] flex-col border-b border-border bg-background px-5 pb-3 sm:px-8 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:p-0`}
        >
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center text-[15px] text-foreground hover:text-accent"
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://github.com/Shmy1234"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center gap-1 text-[15px] text-accent hover:text-foreground"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

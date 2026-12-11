import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 border-b border-border/70">
      <nav className="mx-auto max-w-4xl px-5 h-14 flex items-center justify-between" aria-label="Main">
        <a href="#about" className="font-heading text-lg font-semibold text-primary hover:text-accent transition-colors">
          Sahil Regonda
        </a>

        <ul className="hidden sm:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="text-[15px] text-foreground/80 hover:text-accent transition-colors">
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="sm:hidden -mr-2 p-2 text-foreground"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {isOpen && (
        <ul className="sm:hidden mx-auto max-w-4xl px-5 pb-3 flex flex-col">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-2.5 text-base text-foreground/85 hover:text-accent"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

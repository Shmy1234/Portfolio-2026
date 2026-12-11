import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Work", href: "#work" },
  { name: "Experience", href: "#experience" },
  { name: "All projects", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border">
      <nav className="mx-auto max-w-[1200px] px-5 md:px-12 h-14 flex items-center justify-between" aria-label="Main">
        <a href="#top" className="font-heading text-lg font-semibold text-foreground hover:text-accent transition-colors">
          Sahil Regonda
        </a>

        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="text-[15px] text-secondary hover:text-accent transition-colors">
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://github.com/Shmy1234"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] text-accent hover:underline underline-offset-4"
            >
              GitHub
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden -mr-2 p-2 text-foreground"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {isOpen && (
        <ul className="md:hidden mx-auto max-w-[1200px] px-5 pb-3 flex flex-col">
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

import { useRef, useState } from "react";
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
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border">
      <nav
        className="mx-auto grid max-w-[1200px] grid-cols-[1fr_auto] items-center px-5 md:px-12"
        aria-label="Main"
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !isOpen) return;
          setIsOpen(false);
          menuButton.current?.focus();
        }}
      >
        <a href="#top" className="flex h-14 items-center justify-self-start font-heading text-lg font-semibold text-foreground hover:text-accent">
          Sahil Regonda
        </a>

        <button
          ref={menuButton}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="-mr-2 grid size-11 place-items-center rounded-md text-foreground md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="main-nav-links"
        >
          {isOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>

        <ul
          id="main-nav-links"
          className={`${isOpen ? "flex" : "hidden"} col-span-2 max-h-[calc(100dvh-3.5rem)] flex-col overflow-y-auto pb-3 md:col-span-1 md:flex md:max-h-none md:flex-row md:items-center md:gap-6 md:overflow-visible md:pb-0`}
        >
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex min-h-11 items-center text-[15px] text-secondary hover:text-accent"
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
              onClick={() => {
                if (isOpen) menuButton.current?.focus();
                setIsOpen(false);
              }}
              className="flex min-h-11 items-center text-[15px] text-accent underline-offset-4 hover:underline"
            >
              GitHub
            </a>
          </li>
        </ul>

      </nav>
    </header>
  );
}

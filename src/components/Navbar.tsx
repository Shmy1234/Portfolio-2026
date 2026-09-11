import { useEffect, useRef, useState } from "react";
import { Menu, X, Linkedin, Github, Mail, Palette, Moon, Sun } from "lucide-react";
import { profile } from "@/data/portfolio";
import { useTheme, type ThemeMode } from "@/contexts/ThemeContext";
import { useEffects } from "@/contexts/EffectsContext";
import { ATELIER_SECTIONS } from "@/lib/atelier/contracts";

const palettes = {
  autumn: { icon: Palette, label: "Warm paper" },
  night: { icon: Moon, label: "Evening ink" },
  winter: { icon: Sun, label: "Cool paper" },
} satisfies Record<ThemeMode, { icon: typeof Palette; label: string }>;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { theme, cycleTheme } = useTheme();
  const { reduceEffects, systemReducedMotion, hydrated, setPreference } = useEffects();
  const PaletteIcon = palettes[theme].icon;
  const links = ATELIER_SECTIONS.filter((section) => section.id !== "intro");

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (media.matches) setMenuOpen(false); };
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  const navigate = (id: string) => {
    setMenuOpen(false);
    // Preserve native hash/history and scrolling; only restore a meaningful focus target.
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    });
  };

  return (
    <header className="atelier-header" onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <nav aria-label="Primary" className="container mx-auto px-4 py-3 flex items-center justify-between gap-2">
        <a href="#intro" onClick={() => navigate("intro")} className="font-heading text-xl font-bold text-primary" aria-label={`${profile.name} — home`}>SR.</a>
        <ul className="hidden lg:flex items-center gap-5">
          {links.map(({ id, label }) => (
            <li key={id}><a href={`#${id}`} onClick={() => navigate(id)} className="text-sm font-medium text-foreground hover:text-accent">{label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button type="button" onClick={cycleTheme} className="atelier-icon-button" aria-label={`Change palette; current ${palettes[theme].label}`} title={`Palette: ${palettes[theme].label}`}>
            <PaletteIcon className="w-5 h-5" aria-hidden="true" />
          </button>
          <button type="button" className="atelier-effects-toggle" aria-pressed={reduceEffects} aria-describedby="atelier-effects-help" disabled={!hydrated || systemReducedMotion} onClick={() => setPreference(reduceEffects ? "system" : "reduced")}>
            Reduce effects
          </button>
          <span id="atelier-effects-help" className="sr-only">{systemReducedMotion ? "Your device requests reduced motion. Effects stay reduced." : "Disable decorative motion. Your choice is saved when browser storage is available."}</span>
          <div className="hidden xl:flex items-center gap-1">
            <SocialLinks />
          </div>
          <button ref={menuButton} type="button" onClick={() => setMenuOpen((open) => !open)} className="lg:hidden atelier-icon-button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="atelier-mobile-nav">
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>
      <div id="atelier-mobile-nav" hidden={!menuOpen} className="lg:hidden border-t border-border bg-card">
        <ul className="container mx-auto px-4 py-3 space-y-1">
          {links.map(({ id, label }) => (
            <li key={id}><a href={`#${id}`} onClick={() => navigate(id)} className="block py-2 text-foreground hover:text-accent">{label}</a></li>
          ))}
        </ul>
        <div className="flex gap-3 px-4 pb-3"><SocialLinks /></div>
      </div>
    </header>
  );
}

function SocialLinks() {
  return <>
    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="atelier-icon-button" aria-label="LinkedIn"><Linkedin className="w-4 h-4" aria-hidden="true" /></a>
    <a href={profile.github} target="_blank" rel="noopener noreferrer" className="atelier-icon-button" aria-label="GitHub"><Github className="w-4 h-4" aria-hidden="true" /></a>
    <a href={`mailto:${profile.email}`} className="atelier-icon-button" aria-label="Email"><Mail className="w-4 h-4" aria-hidden="true" /></a>
  </>;
}

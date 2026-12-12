import { profile } from "@/data/portfolio";

const links = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

export function Identity() {
  return (
    <div id="top" tabIndex={-1}>
      <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-secondary">
        {profile.location}
        <span className="mx-2 text-border">|</span>
        {profile.university}
      </p>
      <h1 className="mt-4 font-heading text-[3.25rem] font-medium leading-[0.95] text-foreground lg:whitespace-nowrap lg:text-[3.5rem]">
        {profile.name}
      </h1>
      <p className="mt-5 text-lg leading-snug text-foreground lg:text-xl">
        Software engineer and CS student at the University of Toronto.
      </p>
      <p className="mt-3 max-w-[34rem] text-[15px] leading-relaxed text-secondary [@media(min-width:1024px)_and_(max-height:820px)]:hidden">
        {profile.intro}
      </p>
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className="inline-flex min-h-11 items-center text-[15px] font-medium text-accent underline decoration-border underline-offset-[6px] hover:decoration-accent"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { profile } from "@/data/portfolio";
import profileImage from "@/assets/profile.png";

const links = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

export function HeroSection() {
  return (
    <section id="about" className="scroll-mt-nav">
      <div className="mx-auto max-w-4xl px-5 pt-16 pb-16 md:pt-24 md:pb-20">
        <img
          src={profileImage.src}
          alt="Portrait of Sahil Regonda"
          width={88}
          height={88}
          className="w-[88px] h-[88px] rounded-full object-cover border border-border"
        />
        <h1 className="font-heading text-4xl md:text-[3.25rem] md:leading-[1.1] font-semibold text-primary mt-6">
          {profile.name}
        </h1>
        <p className="text-xl md:text-2xl text-foreground/90 mt-4 max-w-2xl leading-snug">
          Software engineer and CS student at the University of Toronto.
        </p>
        <p className="text-base md:text-lg text-foreground/80 mt-4 max-w-2xl leading-relaxed">{profile.intro}</p>

        <p className="text-[15px] text-muted-foreground mt-6">
          {profile.location} · {profile.citizenship} · {profile.degree}, {profile.graduation}
        </p>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-base">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="font-medium text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-[15px] text-primary font-medium mt-8">{profile.availability}</p>
      </div>
    </section>
  );
}

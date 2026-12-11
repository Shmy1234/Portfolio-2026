import { profile } from "@/data/portfolio";
import profileImage from "@/assets/profile.png";
import { SystemsArt } from "@/components/SystemsArt";

const links = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

export function HeroSection() {
  return (
    <section id="top" tabIndex={-1} className="scroll-mt-nav">
      <div className="mx-auto max-w-[1200px] px-5 md:px-12 pt-14 pb-16 md:pt-24 md:pb-24 grid gap-12 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-4">
            <img
              src={profileImage.src}
              alt="Portrait of Sahil Regonda"
              width={64}
              height={64}
              className="w-16 h-16 rounded-full object-cover border border-border"
            />
            <p className="font-mono text-[13px] text-muted-foreground leading-relaxed">
              University of Toronto
              <br />
              B.Sc. Computer Science, {profile.graduation}
            </p>
          </div>
          <h1 className="font-heading text-[2.75rem] leading-[1.05] md:text-7xl font-semibold text-foreground mt-8 tracking-tight">
            {profile.name}
          </h1>
          <p className="text-xl md:text-2xl text-foreground/90 mt-5 max-w-[36rem] leading-snug">
            Software engineer and CS student at the University of Toronto.
          </p>
          <p className="text-base md:text-lg text-secondary mt-4 max-w-[36rem] leading-relaxed">{profile.intro}</p>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-base">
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

          <p className="font-mono text-[13px] text-muted-foreground mt-8">
            {profile.location} · {profile.citizenship} · {profile.availability}
          </p>
        </div>

        <div className="lg:col-span-5 hidden sm:block">
          <SystemsArt className="w-full h-auto" />
        </div>
      </div>
    </section>
  );
}

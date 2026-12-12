import { profile } from "@/data/portfolio";

const contactLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, external: false },
  { label: "LinkedIn", value: "linkedin.com/in/sahilrr", href: profile.linkedin, external: true },
  { label: "GitHub", value: "github.com/Shmy1234", href: profile.github, external: true },
];

export function ContactSection() {
  return (
    <section id="contact" tabIndex={-1} className="scroll-mt-nav border-t border-border">
      <div className="mx-auto max-w-[1200px] px-5 md:px-12 py-16 md:py-24">
        <h2 className="font-heading text-3xl md:text-[2.5rem] font-semibold text-foreground">Contact</h2>
        <p className="text-base md:text-[17px] text-foreground/80 mt-4 leading-relaxed">
          Email is the fastest way to reach me. {profile.availability}
        </p>

        <dl className="mt-8 grid gap-y-4 sm:grid-cols-[8rem_1fr] text-base">
          {contactLinks.map((link) => (
            <div key={link.label} className="contents">
              <dt className="text-muted-foreground">{link.label}</dt>
              <dd className="-mt-3 sm:mt-0 break-words">
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="font-medium text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent"
                >
                  {link.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>

    </section>
  );
}

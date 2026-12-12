import { profile } from "@/data/portfolio";

const contactLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, external: false },
  { label: "LinkedIn", value: "linkedin.com/in/sahilrr", href: profile.linkedin, external: true },
  { label: "GitHub", value: "github.com/Shmy1234", href: profile.github, external: true },
];

export function ContactSection() {
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="border-t border-border">
      <div className="px-5 py-16 sm:px-8 lg:px-[clamp(2rem,4vw,3.5rem)] lg:py-24">
        <h2 id="contact-heading" className="font-heading text-[2rem] text-foreground lg:text-[2.5rem]">Contact</h2>
        <p className="mt-4 text-[17px] text-foreground leading-relaxed">
          Email is the fastest way to reach me. {profile.availability}
        </p>

        <dl className="mt-8 grid gap-y-4 sm:grid-cols-[8rem_1fr] text-base">
          {contactLinks.map((link) => (
            <div key={link.label} className="contents">
              <dt className="font-mono text-[13px] uppercase tracking-[0.08em] text-secondary sm:pt-0.5">{link.label}</dt>
              <dd className="-mt-3 sm:mt-0 break-words">
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="font-medium text-accent underline decoration-border underline-offset-[6px] hover:decoration-accent"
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

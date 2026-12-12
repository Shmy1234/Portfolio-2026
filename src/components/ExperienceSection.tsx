import { experiences } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" tabIndex={-1} className="scroll-mt-nav border-t border-border">
      <div className="mx-auto max-w-[1200px] px-5 md:px-12 py-16 md:py-24">
        <h2 className="font-heading text-3xl md:text-[2.5rem] font-semibold text-foreground">Experience</h2>

        <ol className="mt-10 max-w-[62rem]">
          {experiences.map((experience) => (
            <li
              key={experience.id}
              className="grid gap-x-10 gap-y-2 md:grid-cols-[11.5rem_1fr] py-8 first:pt-0 border-b border-border/60 last:border-b-0"
            >
              <p className="text-[15px] text-muted-foreground tabular-nums md:pt-1 md:whitespace-nowrap">
                {experience.startDate} to {experience.endDate}
              </p>

              <div>
                <h3 className="font-heading text-xl md:text-2xl font-semibold text-foreground leading-snug">
                  {experience.title}, {experience.company}
                </h3>
                {experience.location && (
                  <p className="text-[15px] text-muted-foreground mt-1">{experience.location}</p>
                )}
                <p className="text-base md:text-[17px] text-foreground/90 mt-3 leading-relaxed">{experience.headline}</p>

                {experience.subRoles && experience.subRoles.length > 0 && (
                  <ul className="mt-3 text-[15px] text-muted-foreground">
                    {experience.subRoles.map((role) => (
                      <li key={role.title}>
                        {role.title}, {role.startDate} to {role.endDate}
                      </li>
                    ))}
                  </ul>
                )}

                <ul className="mt-4 space-y-2 list-disc pl-5 marker:text-accent/70">
                  {experience.description.map((item) => (
                    <li key={item} className="text-base text-foreground/80 leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>

                {experience.teamNote && (
                  <p className="text-[15px] text-muted-foreground mt-4">{experience.teamNote}</p>
                )}

                {experience.skills && experience.skills.length > 0 && (
                  <p className="text-[15px] text-muted-foreground mt-4">{experience.skills.join(", ")}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

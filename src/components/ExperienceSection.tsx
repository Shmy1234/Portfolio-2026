import { experiences } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" tabIndex={-1} aria-labelledby="experience-heading" className="border-t border-border">
      <div className="px-5 py-16 sm:px-8 lg:px-[clamp(2rem,4vw,3.5rem)] lg:py-24">
        <h2 id="experience-heading" className="font-heading text-[2rem] text-foreground lg:text-[2.5rem]">
          Experience
        </h2>

        <ol className="mt-8 max-w-[72rem]">
          {experiences.map((experience) => (
            <li
              key={experience.id}
              className="grid gap-x-10 gap-y-2 border-t border-border py-8 md:grid-cols-[12rem_1fr]"
            >
              <p className="font-mono text-[13px] tabular-nums text-secondary md:pt-1.5">
                {experience.startDate} to {experience.endDate}
              </p>
              <div>
                <h3 className="font-heading text-[1.5rem] leading-snug text-foreground">
                  {experience.title}, {experience.company}
                </h3>
                {experience.location && <p className="mt-1 text-[15px] text-secondary">{experience.location}</p>}
                <p className="mt-3 max-w-[44rem] text-[17px] leading-relaxed text-foreground">{experience.headline}</p>
                <ul className="mt-4 max-w-[44rem] list-disc space-y-2 pl-5 marker:text-accent">
                  {experience.description.map((item) => (
                    <li key={item} className="text-[15px] leading-relaxed text-foreground">
                      {item}
                    </li>
                  ))}
                </ul>
                {experience.skills && experience.skills.length > 0 && (
                  <p className="mt-4 font-mono text-[12px] text-secondary">{experience.skills.join(", ")}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

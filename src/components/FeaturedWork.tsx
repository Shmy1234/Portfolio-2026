import Link from "next/link";
import Image from "next/image";
import { AREAS, STATUS_LABEL, getProject, type PortfolioProject } from "@/lib/projects";

const FEATURES: { id: string; span: string; layout: "wide" | "stack" | "wide-reverse" }[] = [
  { id: "sensorlake", span: "lg:col-span-12", layout: "wide" },
  { id: "forkcache", span: "lg:col-span-7", layout: "stack" },
  { id: "onboard", span: "lg:col-span-5", layout: "stack" },
  { id: "chronos", span: "lg:col-span-12", layout: "wide-reverse" },
];

function Feature({ project, layout, priority }: { project: PortfolioProject; layout: string; priority: boolean }) {
  const areaLabel = AREAS.find((area) => area.id === project.area)?.label ?? project.area;
  const result = project.results[0];
  const wide = layout !== "stack";

  return (
    <article className={wide ? "grid gap-8 lg:grid-cols-12 items-center" : "flex flex-col gap-6 h-full"}>
      {project.media[0] && (
        <Link
          href={`/${project.id}`}
          className={`block rounded-lg overflow-hidden border border-border bg-card ${wide ? "lg:col-span-8" : ""} ${layout === "wide-reverse" ? "lg:order-2" : ""}`}
          aria-label={`${project.title} case study`}
        >
          <Image
            src={project.media[0]}
            alt={`${project.title} running locally`}
            width={1280}
            height={900}
            sizes={wide ? "(max-width: 1024px) 100vw, 740px" : "(max-width: 1024px) 100vw, 620px"}
            className="w-full h-auto"
            priority={priority}
          />
        </Link>
      )}
      <div className={wide ? "lg:col-span-4" : ""}>
        <p className="font-mono text-[13px] text-muted-foreground">
          {areaLabel} · {STATUS_LABEL[project.status]}
        </p>
        <h3 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mt-2">
          <Link href={`/${project.id}`} className="hover:text-accent transition-colors">
            {project.title}
          </Link>
        </h3>
        <p className="text-base md:text-[17px] text-foreground/85 leading-relaxed mt-3">{project.tagline}</p>
        {result && (
          <p className="mt-4 border-l-2 border-highlight pl-3">
            <span className="block text-lg font-semibold text-foreground tabular-nums">{result.value}</span>
            <span className="block text-sm text-muted-foreground mt-1 leading-relaxed">
              <span className="capitalize">{result.kind}</span>. {result.label}
            </span>
          </p>
        )}
        <p className="flex flex-wrap gap-x-5 gap-y-1 mt-5 text-[15px]">
          <Link
            href={`/${project.id}`}
            className="font-medium text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent"
          >
            Read the case study
          </Link>
          <a
            href={project.links.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-secondary underline underline-offset-4 decoration-border hover:text-accent hover:decoration-accent"
          >
            Source on GitHub
          </a>
        </p>
      </div>
    </article>
  );
}

export function FeaturedWork() {
  return (
    <section id="work" tabIndex={-1} className="scroll-mt-nav border-t border-border">
      <div className="mx-auto max-w-[1200px] px-5 md:px-12 py-16 md:py-24">
        <h2 className="font-heading text-3xl md:text-[2.5rem] font-semibold text-foreground">Selected work</h2>
        <p className="text-base md:text-[17px] text-secondary mt-4 max-w-[44rem] leading-relaxed">
          Four of the thirteen, picked for the evidence behind them. Every number is labeled measured, simulated,
          modeled or estimated.
        </p>
        <div className="grid gap-x-12 gap-y-16 lg:grid-cols-12 mt-12">
          {FEATURES.map((feature, index) => {
            const project = getProject(feature.id);
            if (!project) return null;
            return (
              <div key={feature.id} className={feature.span}>
                <Feature project={project} layout={feature.layout} priority={index === 0} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { ProjectCard } from "@/components/projects/ProjectCard";
import { AREAS, FEATURED_IDS, allProjects, featuredProjects, projectsByArea } from "@/lib/projects";

export function ProjectsPortfolio() {
  return (
    <section id="builds" className="dx scroll-mt-nav py-16" aria-labelledby="builds-heading">
      <div className="container mx-auto px-4 max-w-6xl">
        <p className="dx-eyebrow">{allProjects.length} builds</p>
        <h2 id="builds-heading" className="text-3xl md:text-4xl font-semibold mt-2">
          Systems, AI and product builds
        </h2>
        <p className="dx-muted mt-3 max-w-2xl">
          Each project is labeled with its real status. Numbers are marked measured, simulated,
          modeled or estimated, and several projects are early base versions.
        </p>

        <h3 className="dx-eyebrow mt-12 mb-4">Featured</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} variant="featured" />
          ))}
        </div>

        <h3 className="dx-eyebrow mt-12 mb-2">All projects by area</h3>
        <div className="space-y-10 mt-4">
          {AREAS.map((area) => {
            const items = projectsByArea(area.id);
            if (items.length === 0) return null;
            return (
              <div key={area.id} aria-labelledby={`area-${area.id}`}>
                <h4 id={`area-${area.id}`} className="text-lg font-semibold mb-3 flex items-baseline gap-3">
                  {area.label}
                  <span className="dx-num text-sm dx-muted">{items.length}</span>
                </h4>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {[...items]
                    .sort((a, b) => {
                      const rank = (id: string) => {
                        const index = FEATURED_IDS.indexOf(id);
                        return index === -1 ? FEATURED_IDS.length : index;
                      };
                      return rank(a.id) - rank(b.id);
                    })
                    .map((project) => (
                      <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

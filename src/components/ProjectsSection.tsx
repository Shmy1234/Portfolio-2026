import { motion } from "framer-motion";
import { ExternalLink, Globe } from "lucide-react";
import { projects, Project } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-12 scroll-mt-nav relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary section-heading">
            Projects
          </h2>
          <p className="font-body text-muted-foreground mt-4 max-w-2xl mx-auto">
            A gallery of my work — each piece tells a story of problem-solving and creativity
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="flex flex-wrap justify-center gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="painted-card oil-frame h-full flex flex-col"
    >
      <div className="p-5 flex flex-col flex-1">
        {/* Title */}
        <h3 className="font-heading text-xl font-semibold text-primary mb-2">
          {project.title}
        </h3>

        {/* Description */}
        <p className="font-body text-sm text-foreground/70 mb-4 flex-1">
          {project.description}
        </p>

        {/* Links */}
        <div className="flex flex-wrap gap-3 mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-paint-sienna transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            GitHub
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-paint-teal hover:text-paint-sienna transition-colors"
            >
              <Globe className="w-4 h-4" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

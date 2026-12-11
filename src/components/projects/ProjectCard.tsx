"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Github } from "lucide-react";
import { AREAS, STATUS_LABEL, type PortfolioProject } from "@/lib/projects";

export function ProjectCard({ project }: { project: PortfolioProject }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const areaLabel = AREAS.find((area) => area.id === project.area)?.label ?? project.area;

  return (
    <motion.article whileHover={{ y: -4 }} className="painted-card oil-frame h-full flex flex-col">
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-baseline justify-between gap-3 mb-1">
          <h3 className="font-heading text-xl font-semibold text-primary">
            <Link href={`/${project.id}`} className="hover:text-paint-sienna transition-colors">
              {project.title}
            </Link>
          </h3>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-paint-teal/15 text-paint-teal font-medium">
              {areaLabel}
            </span>
            <span className="text-xs text-muted-foreground">{STATUS_LABEL[project.status]}</span>
          </div>
        </div>

        <p className="font-body text-sm text-accent italic mb-3">{project.tagline}</p>

        <p className="font-body text-sm text-foreground/70 mb-3">{project.problem}</p>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden space-y-1.5 mb-2"
            >
              {project.highlights.map((highlight) => (
                <li key={highlight} className="font-body text-sm text-foreground/70 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-paint-sienna mt-[7px] shrink-0" />
                  {highlight}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
          className="self-start mb-3 text-xs text-accent hover:text-paint-sienna flex items-center gap-1 transition-colors"
        >
          <motion.span
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="inline-flex"
          >
            <ChevronDown className="w-3 h-3" />
          </motion.span>
          {isExpanded ? "Hide details" : "How it works"}
        </button>

        <ul className="flex flex-wrap gap-1.5 mb-4 mt-auto" aria-label="Stack">
          {project.stack.map((item) => (
            <li key={item} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-border">
          <a
            href={project.links.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-paint-sienna transition-colors"
          >
            <Github className="w-4 h-4" />
            View Source Code
          </a>
          <Link
            href={`/${project.id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-paint-teal hover:text-paint-sienna transition-colors"
          >
            Screenshots and results
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

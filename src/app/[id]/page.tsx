import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { allProjects, getProject } from "@/lib/projects";
import { portfolioMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map((project) => ({ id: project.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const project = getProject(params.id);
  if (!project) return {};
  return portfolioMetadata({
    path: `/${project.id}`,
    title: `${project.title} | Sahil Regonda`,
    description: project.tagline,
    image: project.id,
  });
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = getProject(params.id);
  if (!project) notFound();
  return <ProjectDetail project={project} />;
}

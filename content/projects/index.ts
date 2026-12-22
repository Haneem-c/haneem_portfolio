import { hoysProject } from "./hoys";
import { chatflowProject } from "./chatflow";
import { padhanaProject } from "./padhana";
import type { ProjectCaseStudy } from "@/lib/types";

export const projects: ProjectCaseStudy[] = [
  hoysProject,
  chatflowProject,
  padhanaProject,
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectCaseStudy | null;
  next: ProjectCaseStudy | null;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}

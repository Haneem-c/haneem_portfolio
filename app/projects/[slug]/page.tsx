import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  projects,
  getProjectBySlug,
  getAdjacentProjects,
} from "@/content/projects";
import { CaseStudyLayout } from "@/components/projects/CaseStudyLayout";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${project.subtitle} | Haneem C`,
      description: project.summary,
      type: "article",
    },
  };
}

async function ProjectCaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(slug);

  return (
    <CaseStudyLayout project={project} previous={previous} next={next} />
  );
}

export default function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<div className="py-16" />}>
      <ProjectCaseStudyContent params={params} />
    </Suspense>
  );
}

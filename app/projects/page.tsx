import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/content/projects";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Technical case studies covering commercial CRM work at Bistux Solutions and independent full-stack AI applications.",
};

export default function ProjectsPage() {
  return (
    <section className="py-14 sm:py-18">
      <Container>
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-wide text-text-muted uppercase">
            Selected Work
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
            Projects &amp; Case Studies
          </h1>
          <p className="mt-4 text-base text-text-secondary">
            Each case study documents the problem being solved, my individual
            responsibilities, system architecture, and current implementation
            status.
          </p>
        </div>

        <div className="mt-12 divide-y divide-border-subtle border-t border-b border-border-subtle">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="grid gap-6 py-8 md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs text-text-muted">
                  0{index + 1} / {project.classification}
                </p>
                <p className="mt-1 text-sm text-text-secondary">
                  {project.organization}
                </p>
              </div>

              <div className="md:col-span-8">
                <h2 className="text-xl font-semibold text-text-primary sm:text-2xl">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {project.title} — {project.subtitle}
                  </Link>
                </h2>

                <p className="mt-2.5 text-base text-text-secondary">
                  {project.summary}
                </p>

                <p className="mt-4 font-mono text-xs text-text-muted">
                  {project.technologies.join(" · ")}
                </p>

                <div className="mt-5">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    <span>Read technical case study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

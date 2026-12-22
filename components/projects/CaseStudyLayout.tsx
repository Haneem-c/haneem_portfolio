import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ProjectCaseStudy } from "@/lib/types";
import { Container } from "@/components/layout/Container";
import { ProjectDiagram } from "@/components/diagrams/ProjectDiagram";
import { StatusBadge } from "./StatusBadge";

interface CaseStudyLayoutProps {
  project: ProjectCaseStudy;
  previous: ProjectCaseStudy | null;
  next: ProjectCaseStudy | null;
}

export function CaseStudyLayout({
  project,
  previous,
  next,
}: CaseStudyLayoutProps) {
  return (
    <article className="py-12 sm:py-16">
      <Container>
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted transition-colors hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to all projects</span>
          </Link>
        </div>

        {/* Header */}
        <header className="border-b border-border-subtle pb-10">
          <p className="font-mono text-xs tracking-wide text-text-muted uppercase">
            {project.classification} · {project.organization}
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
            {project.title} — {project.subtitle}
          </h1>

          <p className="mt-4 max-w-3xl text-base text-text-secondary sm:text-lg sm:leading-relaxed">
            {project.summary}
          </p>

          <div className="mt-6 grid gap-6 border-t border-border-subtle pt-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] text-text-muted uppercase">
                Role
              </p>
              <p className="mt-1 text-sm text-text-primary">
                {project.roleSummary}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-text-muted uppercase">
                Status
              </p>
              <p className="mt-1 text-sm text-text-primary">
                {project.currentStatus}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-text-muted uppercase">
                Technology Stack
              </p>
              <p className="mt-1 font-mono text-xs leading-relaxed text-text-secondary">
                {project.technologies.join(" · ")}
              </p>
            </div>
          </div>
        </header>

        {/* Overview & Problem Statement */}
        <section className="grid gap-6 border-b border-border-subtle py-10 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <h2 className="text-lg font-semibold text-text-primary">
              Overview &amp; Problem
            </h2>
          </div>
          <div className="space-y-4 text-base text-text-secondary md:col-span-8">
            <div className="rounded-xs border border-border-subtle bg-bg-surface p-4">
              <p className="font-mono text-[11px] text-text-muted uppercase">
                Problem Statement
              </p>
              <p className="mt-1.5 text-sm text-text-primary sm:text-base">
                {project.problemStatement}
              </p>
            </div>
            {project.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Objectives & Responsibilities */}
        <section className="grid gap-6 border-b border-border-subtle py-10 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <h2 className="text-lg font-semibold text-text-primary">
              My Role &amp; Objectives
            </h2>
          </div>
          <div className="space-y-8 md:col-span-8">
            <div>
              <h3 className="font-mono text-xs text-text-muted uppercase">
                Individual Responsibilities
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-text-secondary sm:text-base">
                {project.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-text-muted"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs text-text-muted uppercase">
                Project Objectives
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-text-secondary sm:text-base">
                {project.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-text-muted"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Architecture & Data Flow */}
        <section className="border-b border-border-subtle py-10">
          <div className="grid gap-6 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <h2 className="text-lg font-semibold text-text-primary">
                System Architecture
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-base text-text-secondary">
                {project.architectureSummary}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <ProjectDiagram type={project.diagramType} />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.dataFlow.map((step) => (
              <div
                key={step.label}
                className="rounded-xs border border-border-subtle bg-bg-diagram p-4"
              >
                <p className="font-mono text-xs font-medium text-text-primary">
                  {step.label}
                </p>
                <p className="mt-1.5 text-sm text-text-secondary">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Features & Implementation Status */}
        <section className="grid gap-6 border-b border-border-subtle py-10 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <h2 className="text-lg font-semibold text-text-primary">
              Features &amp; Status
            </h2>
          </div>
          <div className="divide-y divide-border-subtle border-t border-border-subtle md:col-span-8">
            {project.features.map((feature) => (
              <div
                key={feature.name}
                className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
              >
                <div>
                  <h3 className="text-base font-medium text-text-primary">
                    {feature.name}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    {feature.description}
                  </p>
                </div>
                <div className="shrink-0 pt-0.5">
                  <StatusBadge status={feature.status} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Notes */}
        <section className="grid gap-6 border-b border-border-subtle py-10 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <h2 className="text-lg font-semibold text-text-primary">
              Engineering Notes
            </h2>
          </div>
          <ul className="space-y-3 text-base text-text-secondary md:col-span-8">
            {project.engineeringNotes.map((note) => (
              <li key={note} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-text-muted"
                />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Adjacent Navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>
                Previous: {previous.title} — {previous.subtitle}
              </span>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-accent sm:ml-auto"
            >
              <span>
                Next: {next.title} — {next.subtitle}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </nav>
      </Container>
    </article>
  );
}

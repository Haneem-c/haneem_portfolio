import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/content/projects";
import { Container } from "@/components/layout/Container";

export function SelectedWork() {
  return (
    <section id="work" className="border-b border-border-subtle py-14 sm:py-18">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
            Selected Work
          </h2>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-accent"
          >
            <span>All projects</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 divide-y divide-border-subtle border-t border-border-subtle">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="grid gap-8 py-10 md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-7">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-text-muted">
                  <span>0{index + 1}</span>
                  <span aria-hidden="true">/</span>
                  <span>{project.classification}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.organization}</span>
                </div>

                <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {project.title} — {project.subtitle}
                  </Link>
                </h3>

                <p className="mt-3 text-base text-text-secondary">
                  {project.summary}
                </p>

                <dl className="mt-4 space-y-2 text-sm">
                  <div>
                    <dt className="inline font-medium text-text-primary">
                      Problem:{" "}
                    </dt>
                    <dd className="inline text-text-secondary">
                      {project.problemStatement}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-text-primary">
                      My role:{" "}
                    </dt>
                    <dd className="inline text-text-secondary">
                      {project.roleSummary}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    <span>Read case study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="rounded-xs border border-border-subtle bg-bg-diagram p-4 sm:p-5">
                  <p className="font-mono text-[11px] font-medium tracking-wider text-text-muted uppercase">
                    System Flow
                  </p>
                  <ol className="mt-3 space-y-1.5 font-mono text-xs text-text-primary">
                    {project.dataFlow.map((step) => (
                      <li key={step.label} className="leading-snug">
                        {step.label}
                      </li>
                    ))}
                  </ol>
                  <div className="mt-4 border-t border-border-subtle pt-3">
                    <p className="font-mono text-[11px] text-text-muted">
                      {project.technologies.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

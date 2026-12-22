import { experiences } from "@/content/experience";
import { Container } from "@/components/layout/Container";

export function Experience() {
  return (
    <section id="experience" className="border-b border-border-subtle py-14 sm:py-18">
      <Container>
        <h2 className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
          Experience
        </h2>

        <div className="mt-8 space-y-10">
          {experiences.map((item) => (
            <article
              key={item.id}
              className="grid gap-6 md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-4">
                <h3 className="text-lg font-semibold text-text-primary">
                  {item.company}
                </h3>
                <p className="mt-1 text-sm font-medium text-text-secondary">
                  {item.role}
                </p>
                <p className="mt-1.5 font-mono text-xs text-text-muted">
                  {item.period ? item.period : item.durationLabel} · {item.location}
                </p>
              </div>

              <div className="md:col-span-8">
                <p className="text-base text-text-secondary">{item.summary}</p>

                <ul className="mt-4 space-y-2.5 text-sm text-text-secondary sm:text-base">
                  {item.responsibilities.map((entry) => (
                    <li key={entry} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-text-muted"
                      />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 font-mono text-xs leading-relaxed text-text-muted">
                  {item.technologies.join(" · ")}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

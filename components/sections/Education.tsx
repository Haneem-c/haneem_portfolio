import { profile } from "@/content/profile";
import { Container } from "@/components/layout/Container";

export function Education() {
  return (
    <section id="education" className="border-b border-border-subtle py-14 sm:py-18">
      <Container>
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <h2 className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
              Education
            </h2>
          </div>

          <div className="md:col-span-8">
            <h3 className="text-lg font-semibold text-text-primary">
              {profile.education.degree}
            </h3>
            <p className="mt-1 text-base text-text-secondary">
              {profile.education.institution}
            </p>
            <p className="mt-1.5 font-mono text-xs text-text-muted">
              {profile.education.status}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
